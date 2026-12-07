"""Prepare FAQ and contact panels from the supplied website recording."""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFilter

root = Path(__file__).resolve().parents[1]
out = root / 'public/assets/screenshots'
cta = Image.open(root / 'docs/user-capture/cta-clean.png').convert('RGB').crop((0, 300, 1908, 1020))
# Replace the recording's small stationary pointer with neighbouring scenery.
patch = cta.crop((807, 201, 827, 234))
mask = Image.new('L', patch.size)
ImageDraw.Draw(mask).rounded_rectangle((2, 2, 17, 30), radius=4, fill=255)
cta.paste(patch, (777, 201), mask.filter(ImageFilter.GaussianBlur(2)))
cta.save(out / 'cta-capture.png', optimize=True)
faq = Image.open(root / 'docs/user-capture/faq-267.png').convert('RGB')
# Remove the recording's stationary pointer from the flat FAQ background;
# the animated pointer is added separately in the composition.
ImageDraw.Draw(faq).rectangle((777, 505, 798, 531), fill=faq.getpixel((810, 510)))
faq.crop((0, 100, 1908, 965)).save(out / 'faq-capture.png', optimize=True)

top = Image.open(root / 'docs/user-capture/form-274.png').convert('RGB')
bottom = Image.open(root / 'docs/user-capture/formulario.png').convert('RGB')
# The recorded pointer sits over an empty textarea; restore its uniform fill.
color = bottom.getpixel((810, 510))
ImageDraw.Draw(bottom).rectangle((777, 505, 798, 531), fill=color)
first = top.crop((0, 620, 1908, 1080))
second = bottom.crop((0, 378, 1908, 730))
form = Image.new('RGB', (1908, first.height + second.height), '#faf8f2')
form.paste(first, (0, 0))
form.paste(second, (0, first.height))
form.save(out / 'form-capture.png', optimize=True)
footer = Image.open(root / 'docs/user-capture/footer-30.png').convert('RGB')
footer.crop((0, 430, 1908, 1080)).save(out / 'footer-capture.png', optimize=True)
print('Prepared FAQ and contact captures')
