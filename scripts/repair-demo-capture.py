"""Restore lazy-loaded original art in the local website capture.

Positions are the 1920px viewport DOM boxes recorded from the running local site.
This changes only the copied capture inside the motion project.
"""
from pathlib import Path
from PIL import Image

root = Path(__file__).resolve().parents[1]
base = Image.open(root / 'public/assets/screenshots/hero-pagina-continua.png').convert('RGBA')
items = [
    ('demo-step-visit.webp', (699, 2632, 173, 158)),
    ('demo-step-offline.webp', (1331, 2908, 173, 174)),
    ('demo-step-history.webp', (699, 3221, 173, 115)),
]
for filename, (x, y, width, height) in items:
    image = Image.open(root / 'public/assets/website' / filename).convert('RGBA')
    image.thumbnail((width, height), Image.Resampling.LANCZOS)
    base.alpha_composite(image, (x + (width - image.width) // 2, y + (height - image.height) // 2))
base.convert('RGB').save(root / 'public/assets/screenshots/hero-pagina-icons.png', optimize=True)
print('Restored three original assets in the copied page capture.')
