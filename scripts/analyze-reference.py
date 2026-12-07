from pathlib import Path
import shutil
import subprocess
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parents[1]
VIDEO = ROOT.parent / "video-referencia.mp4"
OUT = ROOT / "docs" / "reference-frames"
OUT.mkdir(parents=True, exist_ok=True)

font_candidates = [
    Path(r"C:\Windows\Fonts\arial.ttf"),
    Path(r"C:\Windows\Fonts\segoeui.ttf"),
]
font = next((ImageFont.truetype(str(p), 17) for p in font_candidates if p.exists()), ImageFont.load_default())

temp_dir = OUT / "workframes"
temp_dir.mkdir(exist_ok=True)
try:
    for start, end in [(0, 9), (9, 18), (18, 27)]:
        files = []
        seconds = [t / 2 for t in range(start * 2, min(end * 2, 54))]
        for index, second in enumerate(seconds):
            image_path = temp_dir / f"f{index:03d}.png"
            subprocess.run([
                "ffmpeg", "-hide_banner", "-loglevel", "error", "-ss", f"{second:.2f}",
                "-i", str(VIDEO), "-frames:v", "1", "-vf", "scale=210:373:flags=lanczos",
                "-y", str(image_path),
            ], check=True)
            files.append((second, Image.open(image_path).convert("RGB")))
        cell_w, cell_h, label_h, cols = 230, 408, 30, 4
        rows = (len(files) + cols - 1) // cols
        sheet = Image.new("RGB", (cols * cell_w, rows * (cell_h + label_h)), "#efefed")
        draw = ImageDraw.Draw(sheet)
        for idx, (second, image) in enumerate(files):
            x, y = (idx % cols) * cell_w, (idx // cols) * (cell_h + label_h)
            sheet.paste(image, (x + (cell_w - image.width) // 2, y))
            draw.text((x + 8, y + cell_h + 6), f"{second:04.1f}s / f{int(second * 30):03d}", fill="#171916", font=font)
        name = f"contact-{start:02d}-{end:02d}s.png"
        sheet.save(OUT / name, optimize=True)
        print(f"{name}: {len(files)} frames")
finally:
    shutil.rmtree(temp_dir, ignore_errors=True)
