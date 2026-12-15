---
name: image-field-kit-exploded
description: "Create Field Kit Exploded. Four exploded illustrations presented as technical posters with editable part names. Use when the user asks for art-directed image sets; full-size png output."
---

<!-- relay-assets-step -->
## Step 0: get the showcase assets

This Skill's images, audio and video clips are hosted on AI Relay, not inside the zip. Before anything else, run
`python3 scripts/fetch_assets.py` from this Skill's folder. It downloads every file listed in `assets.json` to its
path and checks each sha256, so you work with exactly the files used for the showcase. If it fails with 401, 402 or 403,
ask the user to reinstall this Skill from AI Relay (the download key is tied to their account).

# Field Kit Exploded / 田野工具部件图

Four exploded illustrations presented as technical posters with editable part names.

四款工具的部件海报，物件素材和引导线、部件表可以分别改稿。

Format: HTML image template, 1440×1080 PNG. Style: Exploded view, Industrial, Technical.

## You get

- Four original samples
- Standalone HTML canvas
- Replaceable JPGs and text

## Good for

- Art-directed image sets
- Full-size PNG output

## Not for

- Altering a real identity or copying a brand
- Online collaborative editing

## Generate the artwork first (GPT Image)

1. Ask for the subject, desired aspect, mood and four proposed variants. Confirm the typography is added separately in HTML.
2. Style recipe: A manufacturing-realistic exploded product view: one object, five separated parts on one stable vertical axis, in plausible order, pale warm-gray background, three-quarter camera and generous blank margins. Choose negative-space or full-frame layout based on where annotation goes. Do not generate letters, logos or watermarks.
3. Generate individual assets in GPT Image. Inspect crop, continuity, recognizable components or facial structure, and contrast. Regenerate at most twice per asset if it fails.
4. Save reviewed JPGs as template/assets/01.jpg through 04.jpg and update DATA.set in the HTML. Open #v0 through #v3 and screenshot .canvas at its native dimensions.

## How to use

1. Open `template/index.html`. Content and colours for each variant are in `window.VARIANTS`; add a new entry with the user's content (or edit entry 0).
2. Open `index.html#vN` to show variant N, then screenshot the `.canvas` element at its native size (e.g. Playwright `element.screenshot`) to get the PNG.
3. Keep headline length close to the sample so the layout stays balanced.

## Reproduce the showcase

When the user asks to reproduce the showcase as shipped: if `assets.json` exists, run Step 0 (`python3 scripts/fetch_assets.py`) first. Then build the bundled example exactly as it is, with no new text, images, timing or audio, and hand over the result.
Output the bundled showcase images, using the commands in "How to use" above.

## 照原样做出展示效果

用户要求原样做出展示效果时：如果有 `assets.json`，先做 Step 0（运行 `python3 scripts/fetch_assets.py`）。然后完全按包里的示例做，不加新文字、图片、节奏或音频，直接交付成品。
导出包内展示示例的原图，用上面「How to use」里的命令。

## Example requests

- Make four finished variations for my subject
- Replace the copy while retaining the composition
- Export the canvas at its original dimensions
