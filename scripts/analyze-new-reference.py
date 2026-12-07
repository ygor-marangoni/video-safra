"""Measure the visual change in every extracted reference frame."""
from pathlib import Path
import json
import numpy as np
from PIL import Image

root = Path(__file__).resolve().parents[1]
frames = sorted((root / 'docs/reference-new/frames').glob('frame-*.jpg'))
data = []
previous = None
for number, path in enumerate(frames):
    with Image.open(path) as image:
        arr = np.asarray(image.convert('L').resize((72, 128)), dtype=np.int16)
    change = float(np.abs(arr - previous).mean()) if previous is not None else 0.0
    data.append({'frame': number, 'time': round(number / 30, 4), 'mean_luma': round(float(arr.mean()), 3), 'mean_change': round(change, 3)})
    previous = arr

result = {'fps': 30, 'frame_count': len(data), 'frames': data}
target = root / 'docs/reference-new/frame-metrics.json'
target.write_text(json.dumps(result, ensure_ascii=False, separators=(',', ':')), encoding='utf-8')
print(f'{len(data)} frames measured; saved {target}')
