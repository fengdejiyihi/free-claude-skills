---
name: arch-reveal-hotel-hero
description: "Build a one-screen boutique hotel tour with four rooms, a gold-edged Roman arch transition, separate phone photography and a local stay planner. Use for hospitality pitches, guesthouse launches and architectural portfolios that need a single offline HTML file."
---

<!-- relay-assets-step -->
## Step 0: get the showcase assets

This Skill's images, audio and video clips are hosted on AI Relay, not inside the zip. Before anything else, run
`python3 scripts/fetch_assets.py` from this Skill's folder. It downloads every file listed in `assets.json` to its
path and checks each sha256, so you work with exactly the files used for the showcase. If it fails with 401, 402 or 403,
ask the user to reinstall this Skill from AI Relay (the download key is tied to their account).

# Arch Reveal Hotel Hero / 拱门转场精品酒店首屏

Walk from a sunlit lobby to the last drink of the evening. A doorway opens in the centre of each photograph and the next room fills the screen. Open `out/casa-aurelia/index.html` directly for the finished tour. The planner keeps dates only while the page stays open. It cannot reserve a room.

## Reproduce the showcase

When the user asks to reproduce the showcase as shipped: if `assets.json` exists, run Step 0 (`python3 scripts/fetch_assets.py`) first. Then build the bundled example exactly as it is, with no new text, images, timing or audio, and hand over the result.
Open `out/casa-aurelia/index.html`, using the commands in "Arch Reveal Hotel Hero / 拱门转场精品酒店首屏" above.

## 照原样做出展示效果

用户要求原样做出展示效果时：如果有 `assets.json`，先做 Step 0（运行 `python3 scripts/fetch_assets.py`）。然后完全按包里的示例做，不加新文字、图片、节奏或音频，直接交付成品。
打开 `out/casa-aurelia/index.html`，用上面「Arch Reveal Hotel Hero / 拱门转场精品酒店首屏」里的命令。

## Adapt a property

Use the supplied example when demonstrating the motion. For a new project, collect only missing details.

- A name, bay or neighbourhood, reservation label and short navigation labels.
- Four spaces in visiting order. Each needs a title, local time, a line about the experience and an accent colour. Keep to the limits in `scripts/rules.json`.
- Four landscape and four portrait WebPs with permission to use them. For a fictional concept, combine the style, room and orientation in `assets/image-prompts.json`, generate the lobby first and reference it for the other rooms. Use each wide shot as the matching portrait reference. Check perspective, negative space, accidental lettering and continuity. Regenerate a failed image at most twice before revising its composition. Convert approved originals with `cwebp -q 85 input.png -o assets/img/room.webp`.
- Copy `examples/casa-aurelia.json` under a new filename and edit it. WebP filenames resolve inside `assets/img/`. The example can be rebranded entirely in JSON. Set water only for a pool. The camera pool array gives centre x, centre y, radius x and radius y as fractions of the source measured from top left. Capture cues are pairs of seconds and zero-based room indices. The planner has no external endpoint.

## Build and check

Run in this directory with Node 18+ and Python 3.9+. The built file needs no installation. For the render checks use Playwright with local Chrome and Python Pillow. For an existing Chromium headless shell, set HEADLESS_SHELL to its absolute executable path to select software rendering.

```sh
npm ci
python3 scripts/build.py examples/casa-aurelia.json out/casa-aurelia/index.html
python3 scripts/check.py examples/casa-aurelia.json
python3 scripts/media.py examples/casa-aurelia.json
```

Replace the example stem throughout for a different property. Require CHECK OK in CHECK.txt with both desktop and phone renders present. Inspect text over bright areas and check the navigation, number rail, keyboard, swiping and dates. With reduced motion, rooms change immediately. With WebGL2 unavailable the page uses stills. For production, confirm the imagery and connect a real reservation destination separately.

## Record a tour

Use an empty frames directory. The recording script waits for the shared lock, loads the inline assets and steps through the configured visit. Normal browsing is visitor-driven.

```sh
node scripts/capture_pw.js out/casa-aurelia/index.html frames --w 1440 --h 810 --fps 60 --dur 7
ffmpeg -framerate 60 -i frames/f%05d.png -c:v libx264 -pix_fmt yuv420p -crf 18 -preset slow -movflags +faststart out/preview.mp4
```

Hand over the single built HTML and the preview. The source lives in src/page.html (layout), src/app.js (navigation, copy and timing), src/view.js (shader) and src/base.js (clock). PROMPT.md describes the composition and motion in detail.

## 中文使用说明

直接打开 `out/casa-aurelia/index.html` 体验。复制示例 JSON，填写品牌、四章文案与横竖图文件名，按上面的命令构建和检查。手机需单独检查画面主体与文字区。日期仅保留在当前页面，不会向酒店发送预订。
