#!/usr/bin/env python3
"""Export this HTML deck to PowerPoint: one full-bleed 16:9 image per slide + speaker notes.

usage:
  python3 export_pptx.py                       # screenshots index.html#print itself (needs Playwright: python or node)
  python3 export_pptx.py --slides shots/       # use existing slide PNGs (sorted by name), notes read from index.html
  python3 export_pptx.py --out "Pantry Roads story.pptx"

Requires: pip install python-pptx  (and Playwright for the screenshot step if --slides is not given).
"""
import argparse, json, os, re, shutil, subprocess, sys, tempfile
from pathlib import Path

from pptx import Presentation
from pptx.util import Emu

HERE = Path(__file__).resolve().parent


def notes_from_html(html: str):
    """Fallback: pull notes:"..." strings from the DECK object in slide order."""
    out = []
    for m in re.finditer(r'notes\s*:\s*"((?:[^"\\]|\\.)*)"', html):
        out.append(json.loads('"' + m.group(1) + '"'))
    return out


def shoot(html_path: Path, outdir: Path):
    """Screenshot every .slide at #print, return list of notes from window DECK."""
    url = html_path.resolve().as_uri() + "#print"
    try:
        from playwright.sync_api import sync_playwright
        with sync_playwright() as p:
            b = p.chromium.launch(); pg = b.new_page(viewport={"width": 1920, "height": 1080})
            pg.goto(url); pg.wait_for_timeout(2000)
            for i, el in enumerate(pg.query_selector_all(".slide")):
                el.screenshot(path=str(outdir / f"slide_{i:02d}.png"))
            notes = pg.evaluate("DECK.slides.map(s => s.notes || '')"); b.close()
            return notes
    except ImportError:
        pass
    if not shutil.which("node"):
        sys.exit("Need Playwright (python or node) to screenshot, or pass --slides DIR with PNGs.")
    js = outdir / "_shoot.js"
    js.write_text(f"""
const {{ chromium }} = require('playwright');
(async () => {{
  const b = await chromium.launch(); const p = await b.newPage({{ viewport: {{ width: 1920, height: 1080 }} }});
  await p.goto({json.dumps(url)}); await p.waitForTimeout(2000);
  const els = await p.$$('.slide');
  for (let i = 0; i < els.length; i++) await els[i].screenshot({{ path: {json.dumps(str(outdir))} + '/slide_' + String(i).padStart(2, '0') + '.png' }});
  console.log(JSON.stringify(await p.evaluate("DECK.slides.map(s => s.notes || '')")));
  await b.close();
}})();""")
    r = subprocess.run(["node", str(js)], capture_output=True, text=True, cwd=os.getcwd())
    if r.returncode:
        sys.exit("Screenshot failed:\n" + r.stderr)
    return json.loads(r.stdout.strip().splitlines()[-1])


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--html", default=str(HERE / "index.html"))
    ap.add_argument("--slides", help="folder of slide PNGs (1920x1080), sorted by filename")
    ap.add_argument("--out", default=str(HERE / "deck.pptx"))
    a = ap.parse_args()
    html = Path(a.html)
    tmp = None
    if a.slides:
        pngs = sorted(Path(a.slides).glob("*.png"))
        notes = notes_from_html(html.read_text(encoding="utf-8"))
    else:
        tmp = Path(tempfile.mkdtemp())
        notes = shoot(html, tmp)
        pngs = sorted(tmp.glob("slide_*.png"))
    if not pngs:
        sys.exit("No slide images found.")

    prs = Presentation()
    prs.slide_width, prs.slide_height = Emu(12192000), Emu(6858000)  # 13.333 x 7.5 in, 16:9
    blank = prs.slide_layouts[6]
    for i, png in enumerate(pngs):
        s = prs.slides.add_slide(blank)
        s.shapes.add_picture(str(png), 0, 0, width=prs.slide_width, height=prs.slide_height)
        if i < len(notes) and notes[i]:
            s.notes_slide.notes_text_frame.text = notes[i]
    prs.save(a.out)
    if tmp:
        shutil.rmtree(tmp, ignore_errors=True)
    print(f"Saved {a.out} ({len(pngs)} slides, {sum(1 for n in notes[:len(pngs)] if n)} with speaker notes)")


if __name__ == "__main__":
    main()
