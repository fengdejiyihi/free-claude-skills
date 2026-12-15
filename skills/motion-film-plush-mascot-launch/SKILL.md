---
name: motion-film-plush-mascot-launch
description: "Make a launch film starring a crew of plush mascots. A 16.5-second playful launch film where three plush mascots with stitched seams, fabric texture and soft contact shadows bounce in, banter in chat bubbles and hold up three product cards before a bouncy brand end card. Swap the brand, dialogue and cards to launch anything friendly. Use when the user asks for consumer and family app launches; brand mascot introductions; playful social feature teasers."
---

# Plush Mascot Launch Film / 毛绒吉祥物发布片

A 16.5-second playful launch film where three plush mascots with stitched seams, fabric texture and soft contact shadows bounce in, banter in chat bubbles and hold up three product cards before a bouncy brand end card. Swap the brand, dialogue and cards to launch anything friendly.

一条 16.5 秒的俏皮发布片：三只带缝线、绒布纹理和柔和投影的毛绒吉祥物弹跳登场，用聊天气泡互相接话，再一起举起三张产品卡片，最后在品牌结尾卡前弹跳。替换品牌名、对话和卡片内容即可。

Format: 1920×1080, 16.5 s, MP4. Style: Plush 3D, Mascot, Playful, Pastel.

## You get

- Three soft 3D-looking plush mascots with seams, fabric texture, highlights and squash-and-stretch bounces
- Four lines of chat-bubble banter and three product cards with mini UIs
- Push, blob-wipe and zoom-through transitions with a bouncy wordmark end card

## Good for

- Consumer and family app launches
- Brand mascot introductions
- Playful social feature teasers

## Not for

- Serious finance or medical brands
- Ads that need real product footage

## How to use

1. Ask the user for their content (or infer it from what they gave you). Map it onto the variables below; keep text lengths close to the defaults so the layout stays balanced. Leave unknown fields at their defaults only if they still make sense for the user's story, otherwise rewrite them.
2. Write the values to `vars.json` (a JSON object of `id: value`).
3. Render: `npx hyperframes render template -o out.mp4 --variables-file vars.json` (needs Node 22.19.0+ and ffmpeg; first run downloads the renderer). Use `-q draft` for a fast check.
4. Check a few frames; if a line overflows, shorten the text rather than editing the layout.
5. To change the look beyond the variables, edit `template/index.html` (HTML + GSAP; one paused timeline).

## Reproduce the showcase

When the user asks to reproduce the showcase as shipped: if `assets.json` exists, run Step 0 (`python3 scripts/fetch_assets.py`) first. Then build the bundled example exactly as it is, with no new text, images, timing or audio, and hand over the result.
Render the bundled composition with any bundled audio to MP4, using the commands in "How to use" above.

## 照原样做出展示效果

用户要求原样做出展示效果时：如果有 `assets.json`，先做 Step 0（运行 `python3 scripts/fetch_assets.py`）。然后完全按包里的示例做，不加新文字、图片、节奏或音频，直接交付成品。
将包内示例合成连同随附音频渲染为 MP4，用上面「How to use」里的命令。

## Variables

| id | type | label | default |
|---|---|---|---|
| `brand` | string | Brand name | Nooks |
| `tag` | string | Cover tag | New · the family planner |
| `head1` | string | Headline line 1 | Plans that |
| `head2` | string | Headline line 2 (*accent*) | *hug* back. |
| `chat` | string | 4 chat lines (speaker\|text) | Bun\|Who’s picking up Milo today? / Toto\|Me! It’s alread… |
| `cardsTitle` | string | Cards headline | Everything the house needs |
| `cards` | string | 3 product cards (title\|line) | Shared calendar\|Everyone’s week in one view / Chore whee… |
| `endLine` | string | End line | The family planner that hugs back. |
| `cta` | string | End button | Free on iOS and Android |
| `accent` | color | Accent | #ff5c8a |

## Example requests

- Make a mascot launch film for our pet feeding reminder app
- Have the three mascots chat about our new shared albums, voice notes and reminders
- Make a mint green promo for a study streak app
