from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parents[1]
ASSETS = ROOT / "public" / "assets"
FILES = [
    ASSETS / "website" / name for name in [
        "cafezal-editorial.webp", "hero-agronomo.webp", "hero-safra-app.webp",
        "mockup-web.webp", "mockup-mobile-900.webp", "benefit-offline-final.webp",
        "benefit-organizacao-v3.webp", "benefit-produtividade-v2.webp",
        "benefit-safra-ia-v5.webp", "benefit-tudo-em-um-v3.webp",
        "demo-step-offline.webp", "resource-visits.webp", "resource-recommendations.webp",
    ]
]
OUT = ROOT / "docs" / "safra-assets-contact-sheet.jpg"
OUT.parent.mkdir(parents=True, exist_ok=True)
font = ImageFont.truetype(r"C:\Windows\Fonts\arial.ttf", 17)
cell_w, cell_h, label_h, cols = 460, 300, 40, 3
rows = (len(FILES) + cols - 1) // cols
sheet = Image.new("RGB", (cols * cell_w, rows * (cell_h + label_h)), "#edece7")
draw = ImageDraw.Draw(sheet)
for i, path in enumerate(FILES):
    x, y = (i % cols) * cell_w, (i // cols) * (cell_h + label_h)
    img = Image.open(path).convert("RGBA")
    img.thumbnail((cell_w - 16, cell_h - 12), Image.Resampling.LANCZOS)
    bg = Image.new("RGBA", img.size, "#d6d8d3")
    bg.alpha_composite(img)
    sheet.paste(bg.convert("RGB"), (x + (cell_w - img.width) // 2, y + (cell_h - img.height) // 2))
    draw.text((x + 8, y + cell_h + 8), path.name, fill="#17221b", font=font)
sheet.save(OUT, quality=92, optimize=True)
print(OUT)
