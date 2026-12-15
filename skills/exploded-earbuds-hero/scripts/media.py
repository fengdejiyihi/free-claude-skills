#!/usr/bin/env python3
"""Store media from real renders: cover.webp (1600x1000) and gallery/*.webp (desktop + phone).

usage: python3 scripts/media.py examples/<brand>.json      (needs Playwright + Chrome, like check.py)
"""
import json, os, subprocess, sys, tempfile, shutil
from PIL import Image
HERE = os.path.dirname(os.path.abspath(__file__)); SKILL = os.path.dirname(HERE)
R = json.load(open(os.path.join(HERE, 'rules.json')))
cfg = sys.argv[1]; brand = os.path.splitext(os.path.basename(cfg))[0]
page = os.path.join(SKILL, 'out', brand, 'index.html')
subprocess.run([sys.executable, os.path.join(HERE, 'build.py'), cfg, page], check=True)
py = '/usr/bin/python3.12' if os.path.exists('/usr/bin/python3.12') else sys.executable
def shots(w, h, times):
    d = tempfile.mkdtemp()
    pw = os.path.join(HERE, 'capture_pw.js')
    pre = ['node', pw] if os.path.exists(pw) else ['xvfb-run', '-a', '-s', '-screen 0 1920x1200x24', py, os.path.join(HERE, 'capture.py')]
    subprocess.run(pre + [page, d,
                    '--w', str(w), '--h', str(h), '--times', ','.join(map(str, times))], check=True, capture_output=True)
    images = [Image.open(os.path.join(d, f't{t:.2f}.png')).convert('RGB') for t in times]
    shutil.rmtree(d)
    return images
shots(1600, 1000, [R['cover_time']])[0].save(os.path.join(SKILL, 'cover.webp'), quality=88)
g = os.path.join(SKILL, 'gallery'); os.makedirs(g, exist_ok=True)
for i, im in enumerate(shots(1440, 810, R['gallery_times'])):
    im.save(os.path.join(g, f'{i+1:02d}.webp'), quality=86)
m = shots(390, 844, [R['gallery_mobile_time']])[0]
m.save(os.path.join(g, f'{len(R["gallery_times"])+1:02d}-phone.webp'), quality=88)
print('cover.webp + gallery/ written')
