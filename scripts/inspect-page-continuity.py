"""Inspect the alignment between the capture and its reconstructed continuation."""
from pathlib import Path
import json
from PIL import Image, ImageDraw

root = Path(__file__).resolve().parents[1]
offsets = json.loads((root / 'docs/user-capture/scroll-offsets.json').read_text())['offsets']
poster = Image.open(root / 'public/assets/screenshots/captura-usuario-pagina.jpg').convert('RGB')
poster = poster.resize((940, round(poster.height * 940 / 1920)))
times = [0, 4, 6, 10, 14, 17, 18, 20, 24, 28, 30]
canvas = Image.new('RGB', (360 * 4, 500 * 3), '#151a17')
draw = ImageDraw.Draw(canvas)
for index, sec in enumerate(times):
    frame_no = min(int(sec * 2) + 1, 63)
    path = root / f'docs/user-capture/frames/capture-{frame_no:03}.jpg'
    capture = Image.open(path).convert('RGB').resize((940, 529))
    stage = Image.new('RGB', (1080, 1350), '#0b3021')
    scroll = offsets[min(frame_no - 1, len(offsets)-1)]
    top = round(min(1350 - 1080 * 940 / 1920, max(72, 1350 - (12486 - scroll) * 940 / 1920)))
    page = Image.new('RGB', (940, 1350), '#0b3021')
    page.paste(poster, (0, round(top - scroll * 940 / 1920)))
    header_crop = round(min(82 * 940 / 1920, max(0, top - 72) * 3))
    page.paste(capture.crop((0, header_crop, 940, 529)), (0, top + header_crop))
    stage.paste(page.crop((0, 72, 940, 1350)), (70, 72))
    stage.thumbnail((360, 450))
    x, yy = (index % 4) * 360, (index // 4) * 500
    canvas.paste(stage, (x, yy + 28))
    draw.text((x + 8, yy + 5), f'{sec}s', fill='white')
canvas.save(root / 'docs/user-capture/continuity-check.jpg', quality=90)
print('Saved continuity-check.jpg')
