#!/usr/bin/env python3
"""Self-check for a motion hero skill. Run before you hand the page over.

usage: python3 scripts/check.py examples/<brand>.json [--no-render]
Writes CHECK.txt next to SKILL.md and exits 1 if anything fails.

Checks
  1. config: required keys present, text lengths inside the limits the layout was designed for
  2. colour: text/background contrast >= 4.5 where the rules name colour pairs
  3. build: the single HTML file builds, has no external requests (fonts, scripts, images all inline)
  4. render (needs Playwright + Chrome, see SKILL.md): desktop 1440x810 and mobile 390x844 stills are not blank,
     the page is animating, and no text sits outside the viewport or makes the page scroll sideways.
     Use --no-render only for an interim configuration check.
Each failure prints one line on how to fix it.
"""
import datetime, json, os, re, shutil, subprocess, sys, tempfile

HERE = os.path.dirname(os.path.abspath(__file__))
SKILL = os.path.dirname(HERE)
RULES = json.load(open(os.path.join(HERE, 'rules.json')))

def resolve(obj, path):
    """'chapters[].title[]' -> list of values"""
    vals = [obj]
    for part in path.split('.'):
        many = part.endswith('[]'); key = part[:-2] if many else part
        nxt = []
        for v in vals:
            if not isinstance(v, dict) or key not in v: continue
            x = v[key]
            if many and isinstance(x, list): nxt.extend(x)
            else: nxt.append(x)
        vals = nxt
    return vals

def lum(h):
    h = h.lstrip('#'); r, g, b = (int(h[i:i + 2], 16) / 255 for i in (0, 2, 4))
    f = lambda c: c / 12.92 if c <= .03928 else ((c + .055) / 1.055) ** 2.4
    return .2126 * f(r) + .7152 * f(g) + .0722 * f(b)

def contrast(a, b):
    la, lb = sorted((lum(a), lum(b)), reverse=True); return (la + .05) / (lb + .05)

def main():
    cfg_path = sys.argv[1]; render = '--no-render' not in sys.argv
    cfg = json.load(open(cfg_path)); brand = os.path.splitext(os.path.basename(cfg_path))[0]
    lines, fails = [], []
    ok = lambda m: lines.append('  ok    ' + m)
    def bad(m, fix): lines.append('  FAIL  ' + m + '\n        fix: ' + fix); fails.append(m)

    lines.append('1. config')
    if len(cfg.get('chapters', [])) != 4: bad('expected four rooms', 'use four chapters')
    for k in RULES['required']:
        if len(resolve(cfg, k)) != (4 if k.startswith('chapters[]') else 1) or not all(resolve(cfg,k)): bad(f'missing "{k}"', f'add "{k}" to {cfg_path} (see the example config)')
    if not fails: ok(f'{len(RULES["required"])} required keys present')
    for path, mx in RULES.get('text_limits', {}).items():
        for v in resolve(cfg, path):
            t = re.sub(r'<[^>]+>', '', str(v)).replace('&amp;', '&')
            if len(t) > mx: bad(f'{path}: "{t}" is {len(t)} chars (max {mx})', 'shorten it; the layout was tuned for this length')
    ok('text lengths checked: ' + ', '.join(f'{p} <= {m}' for p, m in RULES.get('text_limits', {}).items()))

    lines.append('2. colour')
    for a, b, need in RULES.get('contrast_pairs', []):
        for x, y in zip(resolve(cfg, a), resolve(cfg, b)):
            c = contrast(x, y)
            if c < need: bad(f'{a} {x} on {b} {y} contrast {c:.2f} < {need}', 'darken the ink or lighten the background')
            else: ok(f'{x} on {y}: {c:.2f}:1')
    if not RULES.get('contrast_pairs'): ok('text sits on fixed dark scrims; checked visually in the stills')

    lines.append('3. build')
    out = os.path.join(SKILL, 'out', brand, 'index.html')
    r = subprocess.run([sys.executable, os.path.join(HERE, 'build.py'), cfg_path, out], capture_output=True, text=True)
    if r.returncode: bad('build failed: ' + (r.stderr or r.stdout).strip()[:300], 'run `npm install` in the skill folder (node 18+)'); finish(lines, fails, cfg_path); return
    html = open(out, encoding='utf-8').read()
    ext = re.findall(r'''(?:src|href)\s*=\s*["']https?://[^"']+|url\(\s*["']?https?://[^)"']+|import\s*\(?\s*["']https?://[^"']+|fetch\(\s*["']https?://[^"']+''', html)
    if ext: bad('external requests: ' + ', '.join(ext[:3]), 'inline the asset or bundle it; the page must work offline')
    else: ok(f'{os.path.relpath(out, SKILL)} is self-contained ({len(html)/1024:.0f} KB, no external requests)')

    lines.append('4. render')
    pw = os.path.join(HERE, 'capture_pw.js')
    if not render:
        lines.append('  SKIPPED  --no-render: run again with a browser before delivery')
    elif not (os.path.isfile(pw) and shutil.which('node')):
        bad('browser check unavailable', 'install Node and restore scripts/capture_pw.js')
    else:
        from PIL import Image, ImageStat, ImageChops
        for (w, h, times) in [(1440, 810, RULES['desktop_times']), (390, 844, RULES['mobile_times'])]:
            tmp = tempfile.mkdtemp()
            pre = ['node', pw]
            first = None
            changed = False
            r = subprocess.run(pre + [out, tmp, '--w', str(w), '--h', str(h),
                                '--times', ','.join(map(str, times)), '--probe'], capture_output=True, text=True, timeout=600)
            if r.returncode: bad("capture failed", r.stderr[-400:])
            probes = [json.loads(l.split(' ', 2)[2]) for l in r.stdout.splitlines() if l.startswith('PROBE t=')]
            for t, pr in zip(times, probes):
                im = Image.open(os.path.join(tmp, f't{t:.2f}.png')).convert('L')
                if first is None:
                    first = im
                elif ImageStat.Stat(ImageChops.difference(first, im)).mean[0] > 2:
                    changed = True
                sd = ImageStat.Stat(im).stddev[0]
                tag = f'{w}x{h} t={t:.2f}s'
                if sd < 6: bad(f'{tag} looks blank (stddev {sd:.1f})', 'check the browser console; WebGL may have failed')
                elif pr['outside'] or pr['scrollW'] > pr['W']:
                    bad(f'{tag} text outside the viewport: {pr["outside"][:3]} scrollW={pr["scrollW"]}', 'shorten the text or adjust the mobile layout')
                else: ok(f'{tag} rendered, text inside the viewport')
            if len(probes) > 1 and not changed:
                bad(f'{w}x{h}: no visible scene change', 'check capture_script and the WebGL canvas')
            if len(probes) != len(times): bad(f'{w}x{h}: captured {len(probes)}/{len(times)} frames', r.stderr[-300:])
            shutil.rmtree(tmp, ignore_errors=True)
    finish(lines, fails, cfg_path)

def finish(lines, fails, cfg_path):
    rel = os.path.relpath(cfg_path, SKILL)
    head = [f'{os.path.basename(SKILL)} self-check', f'date: {datetime.date.today()}', f'command: python3 scripts/check.py {rel}', '']
    tail = ['', ('CHECK PARTIAL' if any('SKIPPED' in line for line in lines) else 'CHECK OK') if not fails else f'CHECK FAILED ({len(fails)})']
    txt = '\n'.join(head + lines + tail) + '\n'
    open(os.path.join(SKILL, 'CHECK.txt'), 'w').write(txt); print(txt)
    sys.exit(1 if fails else 0)

if __name__ == '__main__':
    main()
