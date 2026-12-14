"""Make the small copies of the project screenshots that the home page shows in thumbnails and cards.

    python tools/make-thumbs.py          (needs Pillow: pip install pillow)

For every picture in assets/projects/<project>/ it writes assets/projects/<project>/sm/<name>.webp, 560px wide.
Run it again after adding or replacing screenshots; copies that are already newer than their source are skipped.
"""
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parent.parent / 'assets' / 'projects'
WIDTH = 560

made = skipped = 0
for src in sorted(ROOT.glob('*/*')):
    if src.suffix.lower() not in {'.png', '.webp', '.jpg', '.jpeg'}:
        continue
    out = src.parent / 'sm' / f'{src.stem}.webp'
    if out.exists() and out.stat().st_mtime >= src.stat().st_mtime:
        skipped += 1
        continue
    out.parent.mkdir(exist_ok=True)
    with Image.open(src) as im:
        im = im.convert('RGB')
        if im.width > WIDTH:
            im = im.resize((WIDTH, round(im.height * WIDTH / im.width)), Image.LANCZOS)
        im.save(out, 'WEBP', quality=78, method=6)
    made += 1

print(f'{made} made, {skipped} already up to date')
