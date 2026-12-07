"""Prepare the real benefits section from two frames of the user's recording."""
from pathlib import Path
from PIL import Image, ImageDraw, ImageOps

root = Path(__file__).resolve().parents[1]
upper = Image.open(root / 'docs/user-capture/benefits-17.png').convert('RGB')
lower = Image.open(root / 'docs/user-capture/benefits-18.png').convert('RGB')

def restore_photo(canvas, name, box, radius=15):
    left, top, right, bottom = box
    source = Image.open(root / 'public/assets/website' / name).convert('RGB')
    photo = ImageOps.fit(source, (right-left, bottom-top), method=Image.Resampling.LANCZOS)
    mask = Image.new('L', photo.size)
    ImageDraw.Draw(mask).rounded_rectangle((0, 0, photo.width-1, photo.height-1), radius=radius, fill=255)
    canvas.paste(photo, (left, top), mask)

# The recording's cursor is over these two photographs. Restore the exact local
# assets within their site image boxes; retain all surrounding site typography.
restore_photo(upper, 'benefit-safra-ia-v5.webp', (214, 209, 937, 589))
restore_photo(lower, 'benefit-offline-final.webp', (719, 302, 1190, 650))

width, upper_top, upper_bottom, lower_top, lower_bottom = 1908, 96, 705, 293, 795
gap = 18
height = upper_bottom-upper_top + gap + lower_bottom-lower_top + 105
section = Image.new('RGB', (width, height), '#edefea')
section.paste(upper.crop((0, upper_top, width, upper_bottom)), (0, 0))
section.paste(lower.crop((0, lower_top, width, lower_bottom)), (0, upper_bottom-upper_top+gap))
section.save(root / 'public/assets/screenshots/benefits-section-local.png', optimize=True)

# Preserve the site's three original cards without the recording's cursor.
for index, bounds in enumerate(((204,293,695,792),(707,293,1200,792),(1215,293,1707,792)), 1):
    lower.crop(bounds).save(root / f'public/assets/website/benefit-card-clean-{index}.png', optimize=True)
print(f'Prepared section {width}x{height} and three original cards')
