#!/usr/bin/env python3
"""Build a self-contained single-file hero page from src/ + a brand config.

usage: python3 scripts/build.py examples/<brand>.json out/<brand>/index.html
needs: node + esbuild + three@0.169.0 (run `npm install` once in the skill folder; package.json is included)

- bundles src/app.js (+ three.js) into one inline script with esbuild
- inlines the woff2 fonts listed in src/page.html (<!--FONTS: file1, file2 -->) as base64
- inlines images named "asset:images/..." in the config as data URIs
- inlines the brand config as <script id="config" type="application/json">
Result has no external requests: open it straight from disk, or drop it into any host.
"""
import base64, json, os, re, subprocess, sys, html

HERE = os.path.dirname(os.path.abspath(__file__))
SKILL = os.path.dirname(HERE)

def find_esbuild():
    for base in (SKILL, os.path.dirname(SKILL), os.path.expanduser('~/work/ms')):
        p = os.path.join(base, 'node_modules', '.bin', 'esbuild')
        if os.path.exists(p):
            return p, base
    sys.exit('esbuild not found. Run `npm install` in the skill folder first (needs node 18+).')

def font_face(fname):
    # file name pattern: <family-slug>-latin-<weight>-<style>.woff2
    m = re.match(r'(.+?)-latin-(\d+)-(normal|italic)\.woff2$', fname)
    fam = ' '.join(w.capitalize() for w in m.group(1).split('-'))
    data = base64.b64encode(open(os.path.join(SKILL, 'assets', 'fonts', fname), 'rb').read()).decode()
    return (f"@font-face{{font-family:'{fam}';font-style:{m.group(3)};font-weight:{m.group(2)};"
            f"font-display:block;src:url(data:font/woff2;base64,{data}) format('woff2')}}")

MIME = {'.webp': 'image/webp', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.png': 'image/png'}

def inline_assets(v):
    """Any config string "asset:<path under assets/>" becomes an inline data URI."""
    if isinstance(v, dict):
        return {k: inline_assets(x) for k, x in v.items()}
    if isinstance(v, list):
        return [inline_assets(x) for x in v]
    if isinstance(v, str) and v.startswith('asset:'):
        p = os.path.join(SKILL, 'assets', v[6:])
        if not os.path.exists(p):
            sys.exit(f'missing asset {p} (run scripts/prep_images.py first)')
        mime = MIME[os.path.splitext(p)[1].lower()]
        return f'data:{mime};base64,' + base64.b64encode(open(p, 'rb').read()).decode()
    return v

def main():
    cfg_path, out_path = sys.argv[1], sys.argv[2]
    cfg = json.load(open(cfg_path))
    cfg = inline_assets(cfg)
    page = open(os.path.join(SKILL, 'src', 'page.html')).read()
    esb, nm_base = find_esbuild()
    env = dict(os.environ, NODE_PATH=os.path.join(nm_base, 'node_modules'))
    js = subprocess.run([esb, os.path.join(SKILL, 'src', 'app.js'), '--bundle', '--minify', '--format=iife',
                         '--target=es2020', '--log-level=warning'], capture_output=True, text=True,
                        env=env, cwd=nm_base)
    if js.returncode:
        sys.exit(js.stderr)
    fonts = re.search(r'<!--FONTS:(.*?)-->', page).group(1).split(',')
    css = ''.join(font_face(f.strip()) for f in fonts if f.strip())
    conf = json.dumps(cfg, ensure_ascii=False).replace('</', '<\\/')
    out = (page.replace('/*FONT_FACES*/', css)
               .replace('{{TITLE}}', html.escape(cfg.get('page_title', cfg.get('brand', 'Hero'))))
               .replace('{{LANG}}', cfg.get('lang', 'en'))
               .replace('{{CONFIG}}', conf)
               .replace('{{SCRIPT}}', js.stdout.replace('</script', '<\\/script')))
    os.makedirs(os.path.dirname(os.path.abspath(out_path)), exist_ok=True)
    open(out_path, 'w').write(out)
    print(f'wrote {out_path} ({len(out)/1024:.0f} KB)')

if __name__ == '__main__':
    main()
