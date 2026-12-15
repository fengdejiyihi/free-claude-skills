---
name: exploded-earbuds-hero
description: Build an offline, interactive 3D earbud launch page with a seven-part exploded view, a charging case and projected component labels. Use for audio hardware launches, feature tours and engineering exhibits where visitors should be able to open and reassemble a product by dragging, scrolling or using the keyboard.
---

# Exploded Earbuds Hero / 耳机爆炸图首屏

Open `out/kestrel-audio/index.html` directly for the finished example. Drag right to follow the signal chain from touch plate to silicone tip. Drag left to close it. The entire scene, controls and fonts travel with the HTML file.

## Reproduce the showcase

When the user asks to reproduce the showcase as shipped: if `assets.json` exists, run Step 0 (`python3 scripts/fetch_assets.py`) first. Then build the bundled example exactly as it is, with no new text, images, timing or audio, and hand over the result.
Open `out/kestrel-audio/index.html`, using the commands in "Exploded Earbuds Hero / 耳机爆炸图首屏" above.

## 照原样做出展示效果

用户要求原样做出展示效果时：如果有 `assets.json`，先做 Step 0（运行 `python3 scripts/fetch_assets.py`）。然后完全按包里的示例做，不加新文字、图片、节奏或音频，直接交付成品。
打开 `out/kestrel-audio/index.html`，用上面「Exploded Earbuds Hero / 耳机爆炸图首屏」里的命令。

## Adapt the example

1. Read `PROMPT.md` for the layout and motion specification. Collect the brand, short model name, subtitle, finish, three performance figures and seven component descriptions. Keep a fictional sample if the user only wants a concept. Confirm any product claims before publishing.
2. Use Node 18+ and Python 3.9+. Run `npm install` here. For full checks and media export, use a machine with Chrome and install `npm install --no-save playwright` and `python3 -m pip install Pillow`. The capture script uses the installed Chrome. An existing Chromium headless shell can be selected with the CHROME_SHELL environment variable.
3. Copy `examples/kestrel-audio.json` to `examples/studio.json`. Change only JSON for a rebrand. Follow the text limits in `scripts/rules.json`. Each specs pair gives the value first and caption second. Each labels pair gives a part name and its parameter. Keep the seven slots in mechanical order. The phone shows slots 2, 4 and 7. Use six-digit hex colours. Keep the capture cues in ascending milliseconds.
4. Run `python3 scripts/build.py examples/studio.json out/studio/index.html`, then `python3 scripts/check.py examples/studio.json`. Inspect CHECK.txt. Resolve any FAIL or SKIPPED render checks before delivery. Verify the title and part labels visually in a browser. A different product silhouette requires edits to `src/model.js` and its anchors in `src/app.js`.
5. Hand over `out/studio/index.html`. No server or npm packages are needed by visitors. Modern WebGL2 browsers render the model. Other browsers get a parts list.

## Check the interaction

- Test the wheel, horizontal drag, vertical swipe and both ends of the range. Down and right open the stack. Up and left close it. Home and End jump to the endpoints.
- Play the demo, pause in the middle and take over with a drag. Check that each visible leader follows the same part. On a portrait phone expect three labels and a row of performance figures. Reduced motion replaces playback with an instant toggle.
- The included English example uses Latin fonts. For a new script, check font coverage and label widths at the target size.

## Optional media export

Run these commands from the package directory. The still export replaces the cover and gallery, so keep a copy of the example if needed. Use a fresh frames directory.

```sh
python3 scripts/media.py examples/studio.json
node scripts/capture_pw.js out/studio/index.html frames --w 1440 --h 810 --fps 60 --dur 7
ffmpeg -framerate 60 -i frames/f%05d.png -c:v libx264 -pix_fmt yuv420p -crf 18 -preset slow -movflags +faststart out/studio-preview.mp4
```

Use `--times 0.8,3.6,6.9 --probe` for a few diagnostic frames. The clock in `src/base.js` runs on fixed steps. Capture mode exposes `window.__seek(seconds)` after `window.__ready`. The sample preview is silent.

## 中文使用说明

直接打开 `out/kestrel-audio/index.html` 试玩。复制示例 JSON，按上面的命令构建并自检。保留七个零件的顺序，性能数据按「数值、说明」填写，部件按「名称、参数」填写。更换品牌文案、配色、机位和时长只需改 JSON。模型结构和投影锚点需要在源码中调整。交付前请核实产品参数，并检查手机上的三个标注。
