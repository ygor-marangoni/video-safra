from pathlib import Path
from PIL import Image


ROOT = Path(__file__).resolve().parents[1]
SHOTS = ROOT / "public" / "assets" / "screenshots"
OUT = SHOTS / "desktop-scroll-composite.png"
WIDTH = 1920


def fit_width(path: Path, crop_height: int | None = None) -> Image.Image:
    image = Image.open(path).convert("RGB")
    if crop_height is not None:
        image = image.crop((0, 0, image.width, min(crop_height, image.height)))
    height = round(image.height * WIDTH / image.width)
    return image.resize((WIDTH, height), Image.Resampling.LANCZOS)


# These are real local HTTP captures of the page and its sections. The full-page
# browser screenshot left IntersectionObserver sections blank, so compose the
# already-activated element captures in their original page order instead.
parts = [
    fit_width(SHOTS / "desktop-hero-4k.png", crop_height=2160),
    fit_width(SHOTS / "section-modules.png"),
    fit_width(SHOTS / "section-demo.png"),
    fit_width(SHOTS / "section-resources.png"),
    fit_width(SHOTS / "section-benefits.png"),
    fit_width(SHOTS / "section-compare.png"),
]
height = sum(part.height for part in parts)
page = Image.new("RGB", (WIDTH, height), "#f4f1ea")
top = 0
for part in parts:
    page.paste(part, (0, top))
    top += part.height
page.save(OUT, format="PNG", optimize=True)
print(f"Saved {OUT} ({WIDTH}x{height}) from {len(parts)} local captures")
