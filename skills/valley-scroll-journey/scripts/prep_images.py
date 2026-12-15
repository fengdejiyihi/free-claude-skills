#!/usr/bin/env python3
"""Turn the generated PNG plates into web-sized WebP files for the build.

usage: python3 scripts/prep_images.py <folder with 01-dawn-wide.png ...> [assets/images]
- *-wide.png  -> max 2400 px wide, WebP q82 (desktop plates, 16:9)
- *-phone.png -> max 1200 px wide, WebP q82 (phone plates, 2:3)
needs Pillow (pip install pillow). Prints each output size so you can see the page weight.
"""
import os, sys
from PIL import Image

src = sys.argv[1]
dst = sys.argv[2] if len(sys.argv) > 2 else os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'assets', 'images')
os.makedirs(dst, exist_ok=True)
total = 0
for f in sorted(os.listdir(src)):
    if not f.lower().endswith('.png') or not ('-wide' in f or '-phone' in f):
        continue
    im = Image.open(os.path.join(src, f)).convert('RGB')
    maxw = 2400 if '-wide' in f else 1200
    if im.width > maxw:
        im = im.resize((maxw, round(im.height * maxw / im.width)), Image.LANCZOS)
    out = os.path.join(dst, f[:-4] + '.webp')
    im.save(out, 'WEBP', quality=82, method=6)
    n = os.path.getsize(out); total += n
    print(f'{out}  {im.width}x{im.height}  {n/1024:.0f} KB')
print(f'total {total/1024:.0f} KB')
