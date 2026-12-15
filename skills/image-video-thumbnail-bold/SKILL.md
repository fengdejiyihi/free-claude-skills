---
name: image-video-thumbnail-bold
description: "Make a click-worthy video thumbnail. A YouTube-style thumbnail system with a huge outlined headline, an illustrated host and hero object with sticker outlines and rim light, and red circles, arrows and price stickers. It ships four finished looks for tech review, cooking, travel and personal finance. Use when the user asks for youtube and video-platform thumbnails; podcast and course episode covers; first frames for social video."
---

# Bold Video Thumbnail Kit / 爆款视频封面模板

A YouTube-style thumbnail system with a huge outlined headline, an illustrated host and hero object with sticker outlines and rim light, and red circles, arrows and price stickers. It ships four finished looks for tech review, cooking, travel and personal finance.

YouTube 风格的视频封面系统：超大描边标题、带白色贴纸描边和轮廓光的插画人物与主体物，再加上红圈、箭头和价格贴纸。内置数码测评、美食、旅行、理财 4 套完整配色和场景。

Format: HTML image template, 1280×720 PNG. Style: YouTube, Bold Type, Sticker Outline, Illustrated.

## You get

- Four finished thumbnails: tech review, 15-minute ramen, Lisbon on a budget and a savings story
- An illustrated host with swappable expression, hair, outfit and hand pose, plus phone, ramen, tram and piggy-bank subjects
- Headline, accent colour, badge, circle-and-arrow callout and channel name all live in one data object

## Good for

- YouTube and video-platform thumbnails
- Podcast and course episode covers
- First frames for social video

## Not for

- Thumbnails that need a real photo cut-out
- Quiet
- minimal brand visuals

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

- Make a thumbnail for my headphone review that says DON'T BUY YET
- Make a travel thumbnail: Tokyo for 5 days on $500
- Turn the finance one purple and change the headline to I PAID OFF $80K
