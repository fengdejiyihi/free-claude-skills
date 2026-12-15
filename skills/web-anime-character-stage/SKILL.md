---
name: web-anime-character-stage
description: "Give your original character a stage page where she breathes. A dark stage page for an original character. A full-body anime girl stands in a spotlight with floating particles; she breathes, blinks at random, leans toward the cursor and hops when clicked, with her lines typed into a speech bubble. A side panel switches 6 motion states and 4 stage lights, and below sit her profile, a voice-line wall and this week's schedule. Use when the user asks for home pages for vtubers and original characters; character intro pages for games and anime projects; interactive character booths for events."
---

<!-- relay-assets-step -->
## Step 0: get the showcase assets

This Skill's images, audio and video clips are hosted on AI Relay, not inside the zip. Before anything else, run
`python3 scripts/fetch_assets.py` from this Skill's folder. It downloads every file listed in `assets.json` to its
path and checks each sha256, so you work with exactly the files used for the showcase. If it fails with 401, 402 or 403,
ask the user to reinstall this Skill from AI Relay (the download key is tied to their account).

# Interactive Anime Character Stage / 动漫角色互动舞台页

A dark stage page for an original character. A full-body anime girl stands in a spotlight with floating particles; she breathes, blinks at random, leans toward the cursor and hops when clicked, with her lines typed into a speech bubble. A side panel switches 6 motion states and 4 stage lights, and below sit her profile, a voice-line wall and this week's schedule.

一个深色舞台风格的角色主页：聚光灯和漂浮粒子中间站着一位全身动漫角色，她会呼吸、随机眨眼、跟着鼠标微微倾身，点她就跳一下并在气泡里说出台词。侧边面板切换 6 种动作状态和 4 套舞台灯光，下方是角色资料、台词墙和本周日程。

Format: multi-page website in one HTML file (home plus routed subpages, HTML/CSS/JS). Style: Anime, Character Stage, Dark, Interactive.

## You get

- Two pixel-aligned full-body frames (eyes open and closed) generated with GPT Image, plus `template/cutout.py` for background removal and the blink patch
- Breathing, blinking, cursor lean, click-to-hop with typed speech bubbles, 6 motion states and 4 stage lights, all in code
- A profile card, a voice-line wall that plays on stage and a weekly schedule, laid out for desktop and mobile

## Good for

- Home pages for VTubers and original characters
- Character intro pages for games and anime projects
- Interactive character booths for events

## Not for

- Rigged Live2D models with lip sync
- Real people or existing copyrighted characters

## Generate the artwork first (GPT Image)

1. Ask for the character: name, age vibe, hair, eyes, outfit, one signature item, personality in three words. Write a one-paragraph character sheet and reuse it verbatim.
2. Prompt for frame 1: '<character sheet>, full-body anime illustration, standing front view, arms relaxed at sides, feet together, whole body in frame with margin, clean cel shading, plain flat dark charcoal background, no text, no watermark'. Portrait 1024x1536.
3. Generate frame 1 with GPT Image (in Codex just ask it to generate and save the image). Generate frame 2 with frame 1 attached: 'identical image, same pose, camera, lighting and background, only the eyes are gently closed in a smile'.
4. The two character frames (eyes open and closed) are GPT Image images in `template/assets/` (downloaded in Step 0). To use the user's character, make two pixel-aligned full-body frames and process them with `template/cutout.py` (step 5); motion, lights and speech bubbles are code.
5. Run `python3 cutout.py open.png closed.png assets/` (writes char.webp and blink.webp on the same canvas). If the outfit is close to the backdrop colour, raise or lower `--tol`.
6. Edit the CHARACTER object in index.html: name, kana, tag, intro, stats, lines, lights (stage colours), profile, voices, schedule. Open the page and check breathing, blink, hop, the speech bubble placement on desktop and mobile.

## How to use

1. Copy `template/` into the user's project (or serve it as is). Replace the character name, profile, voice lines and schedule with the user's; keep section structure unless asked.
2. Change colours and fonts through the CSS variables at the top of the style block.
3. Check desktop (1440 px) and mobile (390 px) widths before handing over.
4. Illustrations are inline SVG: recolour them with the palette variables, or swap in the user's own images.

## Reproduce the showcase

`template/index.html` is the exact site shown on the store page: the home page and every subpage (navigation, detail pages, booking or sign-up flows) are routed inside this one HTML file, and its images and fonts sit in `template/assets/` (after Step 0). To make the showcase, open it as is; do not rebuild it from scratch. Forms, baskets and sign-ups are demo-only (kept in memory, nothing is sent); wire them to the user's backend when going live.

## 照原样做出展示效果

`template/index.html` 就是商店页上展示的那个站：首页和所有子页面（导航、详情页、预约或注册流程）都在这一个 HTML 里切换，图片和字体在 `template/assets/`（做完 Step 0 后就位）。要做出和展示一样的效果就直接打开用，不要重写。表单、购物篮、注册只是演示（数据只在内存里，不会发出）；正式上线时接到用户自己的后端。

## Example requests

- Make a stage page for my original character Rin Shiraishi that blinks and talks
- Build a VTuber intro page with a stream schedule and clickable voice lines
- Turn our game's heroine into an interactive character for the event page with golden stage lights
