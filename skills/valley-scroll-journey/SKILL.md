---
name: valley-scroll-journey
description: Build a cinematic scroll hero for a travel, hotel or outdoor brand from four photographic plates of one place (dawn, noon, dusk, night): each scroll step pushes the camera into the current plate, rolls a mist wipe across the frame and settles on the next, with drifting mist, twinkling stars and the headline changing with it. Ships with original image prompts for Codex or any image model. Single offline HTML file.
---

<!-- relay-assets-step -->
## Step 0: get the showcase assets

This Skill's images, audio and video clips are hosted on AI Relay, not inside the zip. Before anything else, run
`python3 scripts/fetch_assets.py` from this Skill's folder. It downloads every file listed in `assets.json` to its
path and checks each sha256, so you work with exactly the files used for the showcase. If it fails with 401, 402 or 403,
ask the user to reinstall this Skill from AI Relay (the download key is tied to their account).

# Valley Scroll Journey / 山谷一镜到底首屏

Scroll pushes through four photos of one valley, from dawn to night. One self-contained HTML file: photos, 3D engine and fonts inline, no external requests, works offline and on phones.

Read `PROMPT.md` for the full design spec (scene, materials, layout, timings, fallbacks). This file is how to run it.

## Ask the user only for what is missing
- **brand**: Place or brand name (required)
- **chapters**: 4 chapters: name, time, temperature, elevation, two-line title, one-sentence body (required)
- **images**: Per chapter: a 16:9 photo and a 2:3 phone photo of the same place, or generate them from assets/image-prompts.json (required)
- **mood**: Per chapter: mist amount and colour, star twinkle, the column to keep centred on narrow screens (optional, sensible defaults in the example)
- **ctas**: Nav and button labels (optional, sensible defaults in the example)

Keep every brand, product and customer name the user's own or fictional. Never put a real third-party brand on the page.

## Steps
1. `npm install` in this folder (node 18+; installs esbuild and three 0.169.0).
2. Copy `examples/vael-ridge.json` to `examples/<their-brand>.json` and fill it in. Keep text inside the limits in `scripts/rules.json` (the layout was tuned for them).
   Images: put eight PNG or JPG files named like `01-dawn-wide.png` / `01-dawn-phone.png` in a folder (16:9 desktop, 2:3 phone; or generate them from `assets/image-prompts.json`, changing the place to theirs), run `python3 scripts/prep_images.py <folder>` (needs Pillow), and point each chapter's `image` at `asset:images/<name>.webp`.
3. Build: `python3 scripts/build.py examples/<their-brand>.json out/<their-brand>/index.html`
4. Self-check: `python3 scripts/check.py examples/<their-brand>.json` → writes `CHECK.txt`. Fix every FAIL line before handing over.
5. Optional, Linux with WebKitGTK + Xvfb (`apt install xvfb gir1.2-webkit2-4.1 python3-gi`):
   - stills for the store: `python3 scripts/media.py examples/<their-brand>.json`
   - 7 s preview: `xvfb-run -a -s "-screen 0 1920x1200x24" python3 scripts/capture.py out/<their-brand>/index.html frames --w 1440 --h 810 --fps 60 --dur 7` then `ffmpeg -framerate 60 -i frames/f%05d.png -c:v libx264 -pix_fmt yuv420p -crf 18 out/preview.mp4`
   The page renders frame by frame in capture mode (`?capture=1`, `window.__seek(t)`), so the video is smooth on any machine.
6. Hand over `out/<their-brand>/index.html`. It can be uploaded to any static host as is.

## Reproduce the showcase

When the user asks to reproduce the showcase as shipped: if `assets.json` exists, run Step 0 (`python3 scripts/fetch_assets.py`) first. Then build the bundled example exactly as it is, with no new text, images, timing or audio, and hand over the result.
Open `out/vael-ridge/index.html`, using the commands in "Steps" above.

## 照原样做出展示效果

用户要求原样做出展示效果时：如果有 `assets.json`，先做 Step 0（运行 `python3 scripts/fetch_assets.py`）。然后完全按包里的示例做，不加新文字、图片、节奏或音频，直接交付成品。
打开 `out/vael-ridge/index.html`，用上面「Steps」里的命令。

## Files
- `src/page.html`, `src/app.js`, `src/base.js`: the page, the scene, the shared clock and easing
- `scripts/build.py` bundles everything into one HTML; `check.py`, `media.py`, `capture.py` test and record it
- `examples/vael-ridge.json` + `out/vael-ridge/index.html` + `out/preview.mp4`: the tested example
