"""Reconstruct the scrolling page from the user's actual capture for motion layout."""
from pathlib import Path
import json
import numpy as np
from PIL import Image

root = Path(__file__).resolve().parents[1]
files = sorted((root / 'docs/user-capture/frames').glob('capture-*.jpg'))
if not files:
    raise SystemExit('Missing extracted frames')
sample_w, sample_h = 320, 180
images = []
for path in files:
    with Image.open(path) as image:
        images.append(np.asarray(image.convert('L').resize((sample_w, sample_h)), dtype=np.int16))

offsets = [0]
matches = []
for prev, curr in zip(images, images[1:]):
    scores = []
    for shift in range(0, 115):
        top, bottom = 25, sample_h - shift - 3
        if bottom - top < 35:
            scores.append(float('inf'))
            continue
        diff = np.abs(prev[top + shift:bottom + shift, 10:-10] - curr[top:bottom, 10:-10])
        scores.append(float(np.mean(np.minimum(diff, 45))))
    shift = int(np.argmin(scores))
    score = scores[shift]
    # Tiny noisy alignments in a static view are not scroll.
    if shift <= 2 or score > 20:
        shift = 0
    offsets.append(offsets[-1] + shift * 6)
    matches.append({'shift_px': shift * 6, 'score': round(score, 2)})

with Image.open(files[0]) as first:
    canvas = Image.new('RGB', (1920, max(1080, offsets[-1] + 1080)), '#faf8f1')
    canvas.paste(first.convert('RGB'), (0, 0))
last_offset = 0
for path, offset in zip(files[1:], offsets[1:]):
    if offset <= last_offset:
        continue
    with Image.open(path) as image:
        # Keep the previously stitched content and add only newly revealed rows.
        cut = max(0, min(1080, last_offset + 1080 - offset))
        if cut < 1080:
            canvas.paste(image.crop((0, cut, 1920, 1080)).convert('RGB'), (0, offset + cut))
    last_offset = offset

canvas.save(root / 'public/assets/screenshots/captura-usuario-pagina.jpg', quality=94, subsampling=0)
(root / 'docs/user-capture/scroll-offsets.json').write_text(json.dumps({'step_seconds': .5, 'offsets': offsets, 'matches': matches}, indent=2), encoding='utf-8')
print(f'Frames: {len(files)}, height: {canvas.height}, estimated scroll: {offsets[-1]} px')
