# Cut a flat dark (or any flat) backdrop away from a full-body character, and build the blink overlay.
# usage: python3 cutout.py open.png closed.png assets/   [--tol 11]
# writes assets/char.webp (eyes open, transparent) and assets/blink.webp (only the face area of the
# eyes-closed frame, feathered, same canvas size so it stacks pixel-exact on top of char.webp)
import sys, numpy as np
from PIL import Image, ImageDraw, ImageFilter
a_path, b_path, out = sys.argv[1:4]
tol = float(sys.argv[sys.argv.index('--tol') + 1]) if '--tol' in sys.argv else 11
A = Image.open(a_path).convert('RGB'); B = Image.open(b_path).convert('RGB'); W, H = A.size
a = np.asarray(A).astype(np.float32); b = np.asarray(B).astype(np.float32)
bg = np.median(np.concatenate([a[:12].reshape(-1, 3), a[-12:].reshape(-1, 3), a[:, :12].reshape(-1, 3), a[:, -12:].reshape(-1, 3)]), 0)
dist = np.sqrt(((a - bg) ** 2).sum(2))
cand = Image.fromarray(np.where(dist < tol, 255, 0).astype(np.uint8)).copy()
for s in [(0, 0), (W-1, 0), (0, H-1), (W-1, H-1), (W//2, 0), (0, H//2), (W-1, H//2)]:
    if cand.getpixel(s) == 255: ImageDraw.floodfill(cand, s, 128)
fg = Image.fromarray(((np.asarray(cand) != 128) * 255).astype(np.uint8)).filter(ImageFilter.MedianFilter(5))
fg = fg.filter(ImageFilter.MaxFilter(5)).filter(ImageFilter.MinFilter(5))          # close tiny nicks
soft = np.clip((dist - tol * .5) / (tol * 1.6), 0, 1) * 255                          # anti-aliased edge from colour distance
edge = np.asarray(fg.filter(ImageFilter.MinFilter(5))) > 0                            # deep inside -> fully opaque
alpha = np.where(edge, 255, np.minimum(np.asarray(fg), soft)).astype(np.uint8)
alpha = Image.fromarray(alpha).filter(ImageFilter.GaussianBlur(.6))
# where both frames differ most = the eyes; build a feathered face patch from frame B
d = np.abs(a - b).sum(2); ys, xs = np.nonzero(d[:H // 3] > 60)
cy, cx = int(np.median(ys)), int(np.median(xs))
patch = Image.new('L', (W, H), 0); ImageDraw.Draw(patch).ellipse((cx - 150, cy - 70, cx + 150, cy + 80), fill=255)
patch = patch.filter(ImageFilter.GaussianBlur(14))
pa = np.minimum(np.asarray(patch), np.asarray(alpha))
ca = A.convert('RGBA'); ca.putalpha(alpha)
cb = B.convert('RGBA'); cb.putalpha(Image.fromarray(pa.astype(np.uint8)))
S = (800, 1200)
ca.resize(S, Image.LANCZOS).save(f'{out}/char.webp', 'WEBP', quality=90, method=6)
cb.resize(S, Image.LANCZOS).save(f'{out}/blink.webp', 'WEBP', quality=90, method=6)
print('bg', bg, 'eye centre', cx, cy, 'diff px outside face', int((d > 60).sum() - (d[cy-70:cy+80, cx-150:cx+150] > 60).sum()))
