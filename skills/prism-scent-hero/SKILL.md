---
name: prism-scent-hero
description: Build a single offline perfume launch page featuring a draggable faceted glass flacon. Switching one of three fragrances rotates the bottle, raises a new liquid colour and sweeps spectral light across the wall. Use for fragrance collections and beauty campaigns with three variants.
---

# Prism Scent Hero / 棱镜香水首屏

Open `out/maison-verre/index.html` directly to try the fictional collection. Drag the glass, tap a numbered scent, or use the arrow keys. Discover opens the story for that perfume. The camera, cut glass, liquid and timing are specified in `PROMPT.md`.

## Reproduce the showcase

When the user asks to reproduce the showcase as shipped: if `assets.json` exists, run Step 0 (`python3 scripts/fetch_assets.py`) first. Then build the bundled example exactly as it is, with no new text, images, timing or audio, and hand over the result.
Open `out/maison-verre/index.html`, using the commands in "Prism Scent Hero / 棱镜香水首屏" above.

## 照原样做出展示效果

用户要求原样做出展示效果时：如果有 `assets.json`，先做 Step 0（运行 `python3 scripts/fetch_assets.py`）。然后完全按包里的示例做，不加新文字、图片、节奏或音频，直接交付成品。
打开 `out/maison-verre/index.html`，用上面「Prism Scent Hero / 棱镜香水首屏」里的命令。

## Adapt a collection

Use the supplied brief where possible. Request only missing brand and product information. Use a fictional collection or names the customer owns.

1. Copy `examples/maison-verre.json` to `examples/atelier.json`. Keep three entries in `scents` and three notes per entry in top, heart, base order. Split each perfume name into `first` and `last`. Use short Latin text within `scripts/rules.json`. Enter the story, formatted price and size as plain text.
2. Choose six-digit hex colours for `bg`, `ink`, `accent` and `liquid` per scent. Use pale walls and dark type. Check the right-hand list against the brightest passing spectrum. Keep the camera centres and motion defaults for the tested framing. Cue pairs are seconds and zero-based scent index.
3. From this directory use Node 18+ and Python 3.9+. Run `npm ci` and install Pillow with `python3 -m pip install Pillow` in your Python environment. Build with `python3 scripts/build.py examples/atelier.json out/atelier/index.html`.
4. Run `python3 scripts/check.py examples/atelier.json` with local Chrome and Playwright. Read CHECK.txt and fix every failure. Inspect desktop and mobile renders, including the top edge of the cap. Confirm the story and selectors use the new names. A build-only check with `--no-render` leaves the viewport tests incomplete.
5. Generate stills using `python3 scripts/media.py examples/atelier.json`. This replaces the cover and gallery. To replace the preview use the commands below with a fresh frame directory. To reproduce the included example, substitute `maison-verre` for `atelier`.
6. Deliver `out/atelier/index.html` with license notices. It needs no network at runtime. The included preview and artwork depict the sample until regenerated.

```sh
node scripts/capture_pw.js out/atelier/index.html frames --w 1440 --h 810 --fps 60 --dur 7
ffmpeg -y -framerate 60 -i frames/f%05d.png -c:v libx264 -pix_fmt yuv420p -crf 18 -preset slow -movflags +faststart out/preview.mp4
```

For the animated cover, sample 1.25–3.15 seconds at 20 fps, then reverse the interior frames to close the loop. Use an empty `loop` directory.

```sh
mkdir loop
ffmpeg -ss 1.25 -t 1.90 -i out/preview.mp4 -vf fps=20,scale=960:540:flags=lanczos loop/%03d.png
python3 -c "import glob,subprocess; f=sorted(glob.glob('loop/*.png')); subprocess.run(['img2webp','-loop','0','-lossy','-q','65','-d','50',*f,*f[-2:0:-1],'-o','cover.anim.webp'],check=True)"
```

## Runtime and checks

- `src/page.html` holds the responsive layout. `src/app.js` handles selection, accessibility and input. `src/studio.js` builds the crystal, light and liquid. `src/base.js` advances the clock in 1/120-second steps.
- The renderer uses WebGL2. Reduced motion disables idle animation and switches immediately. Without WebGL2 the text catalogue still works.
- The capture helper uses a shared lock. To use an existing Chromium headless shell with software rendering, export `PW_SHELL` as its executable path and `PW_SINGLE=1` before running any of the three media or check commands. The animation uses `?capture=1`, `window.__ready` and `window.__seek(t)`.
- The price is editorial copy. This page has no checkout, tracking or remote API.

## 中文使用说明

直接打开 `out/maison-verre/index.html`，拖动瓶身或点击编号换香。复制示例 JSON，填入三款香名、前中后调、价格、香气故事和配色。按上面的命令构建、检查、录制。内嵌字体使用拉丁字符子集，换中文品牌需另配字体。光带为实时着色器效果，适合展示香水系列，不能用来测量真实玻璃的光学参数。
