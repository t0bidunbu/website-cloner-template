# ~/Projekte/t0bi-shadportfolio/scripts/make-og-image.py
"""Build public/images/og-image.png (1200x630) from the t0bi logo for link previews."""
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
LOGO = ROOT / "public/images/t0bilogoa.v2.png"
OUT = ROOT / "public/images/og-image.png"

W, H = 1200, 630
BG = (10, 10, 10)
FG = (237, 237, 237)
MUTED = (150, 150, 150)
FONT = "/System/Library/Fonts/Menlo.ttc"

img = Image.new("RGB", (W, H), BG)
draw = ImageDraw.Draw(img)

# subtle frame like the site's line borders
draw.rectangle([24, 24, W - 25, H - 25], outline=(40, 40, 40), width=2)

logo = Image.open(LOGO).convert("RGB").resize((430, 430), Image.LANCZOS)
img.paste(logo, (80, (H - 430) // 2))

big = ImageFont.truetype(FONT, 76, index=1)  # Menlo Bold
mid = ImageFont.truetype(FONT, 32)
small = ImageFont.truetype(FONT, 26)

x = 570
draw.text((x, 170), "t0bi.net", font=big, fill=FG)
draw.text((x, 280), "Tobias Laudenklos", font=mid, fill=FG)
draw.text((x, 335), "Developer / Administrator", font=small, fill=MUTED)
draw.text((x, 372), "IT & AI Advisor", font=small, fill=MUTED)
draw.text((x, 450), "bibabook · sDROID · lokale KI", font=small, fill=MUTED)

img.save(OUT, optimize=True)
print(OUT, img.size)
