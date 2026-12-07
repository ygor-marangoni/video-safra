"""Inspect three positions of the static lower-site composition."""
from pathlib import Path
from PIL import Image, ImageDraw

root = Path(__file__).resolve().parents[1]
names = ['cta-capture.png', 'faq-capture.png', 'form-capture.png', 'footer-capture.png']
layers = []
for name in names:
    image = Image.open(root / 'public/assets/screenshots' / name).convert('RGB')
    layers.append(image.resize((1200, round(image.height * 1200 / image.width))))
strip = Image.new('RGB', (1200, sum(image.height for image in layers)), '#f8f7f1')
y = 0
for layer in layers:
    strip.paste(layer, (0, y))
    y += layer.height
sheet = Image.new('RGB', (1080, 500), '#151a17')
draw = ImageDraw.Draw(sheet)
for index, offset in enumerate((90, -220, -530)):
    stage = Image.new('RGB', (1080, 1350), '#f8f7f1')
    stage.paste(strip, (-60, offset))
    stage.thumbnail((360, 450))
    sheet.paste(stage, (index*360, 28))
    draw.text((index*360+8, 5), ('início', 'meio', 'fim')[index], fill='white')
sheet.save(root / 'docs/user-capture/lower-layout-check.jpg', quality=90)
print('Saved lower-layout-check.jpg')
