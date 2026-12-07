"""Align the captured viewport against the reconstructed page at every half second."""
from pathlib import Path
import json
import numpy as np
from PIL import Image

root = Path(__file__).resolve().parents[1]
data_path = root / 'docs/user-capture/scroll-offsets.json'
data = json.loads(data_path.read_text())
paths = sorted((root / 'docs/user-capture/frames').glob('capture-*.jpg'))
with Image.open(root / 'public/assets/screenshots/captura-usuario-pagina.jpg') as image:
    poster = np.asarray(image.convert('L').resize((320, round(image.height / 6))), dtype=np.int16)

original_offsets = data.get('offsets_before_alignment', data['offsets'])
aligned = []
errors = []
for path, estimate in zip(paths, original_offsets):
    with Image.open(path) as image:
        frame = np.asarray(image.convert('L').resize((320, 180)), dtype=np.int16)
    start = max(0, round(estimate / 6) - 16)
    end = min(poster.shape[0] - 179, round(estimate / 6) + 16)
    # The last 35 rows are the join with the continuation; the sticky header is excluded.
    target = frame[142:177, 12:310]
    best, cost = round(estimate / 6), float('inf')
    for position in range(start, end + 1):
        candidate = poster[position + 142:position + 177, 12:310]
        score = float(np.minimum(np.abs(candidate - target), 55).mean())
        if score < cost:
            best, cost = position, score
    aligned.append(best * 6)
    errors.append(round(cost, 2))

data['offsets_before_alignment'] = original_offsets
data['offsets'] = aligned
data['alignment_error'] = errors
data_path.write_text(json.dumps(data, indent=2), encoding='utf-8')
print(f'Aligned {len(aligned)} frames; mean join error {sum(errors) / len(errors):.2f}')
