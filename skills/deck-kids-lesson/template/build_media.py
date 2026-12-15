#!/usr/bin/env python3
"""Run this after adding or replacing photos in assets/ (no dependencies).

The browser cannot read pixels from file:// images, so Export draws slides from the
copies bundled in vendor/media.js. This rewrites that file from assets/*.jpg|png|webp.
"""
import base64, json
from pathlib import Path

HERE = Path(__file__).resolve().parent
MIME = {'.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.png': 'image/png', '.webp': 'image/webp'}


def uri(mime, raw):
    return f'data:{mime};base64,' + base64.b64encode(raw).decode('ascii')


images = {f'assets/{p.name}': uri(MIME[p.suffix.lower()], p.read_bytes())
          for p in sorted((HERE / 'assets').glob('*')) if p.suffix.lower() in MIME}
fonts = ''
for name, file, weights in [('Baloo 2', 'baloo2', '600 800'), ('Nunito', 'nunito', '600 900')]:
    fonts += f"@font-face{{font-family:'{name}';font-weight:{weights};src:url({uri('font/woff2', (HERE / 'vendor' / (file + '.woff2')).read_bytes())}) format('woff2')}}"
(HERE / 'vendor' / 'media.js').write_text('const MEDIA = ' + json.dumps(dict(demo=False, images=images, fonts=fonts)) + ';\n', 'utf-8')
print(f'vendor/media.js: {len(images)} photos bundled')
