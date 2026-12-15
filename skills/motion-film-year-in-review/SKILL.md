---
name: motion-film-year-in-review
description: "Make a year-in-review recap for a brand or creator. An 18-second year recap with candy gradients and confetti pops, three big numbers counting up in sequence and a month-by-month milestone timeline. It closes on top-moment cards and a thank-you card, made for end-of-year posts to fans or customers. Use when the user asks for creator year-end wraps; brand or small-shop annual recaps; community, podcast or team anniversaries."
---

# Confetti Year in Review / 彩纸年度回顾

An 18-second year recap with candy gradients and confetti pops, three big numbers counting up in sequence and a month-by-month milestone timeline. It closes on top-moment cards and a thank-you card, made for end-of-year posts to fans or customers.

一条 18 秒的年度回顾短片，糖果色渐变和彩纸爆开，三个大数字依次跳动计数，再按月份时间轴回顾里程碑。以"年度高光"卡片和感谢页收尾，适合年底发给粉丝或客户。

Format: 1920×1080, 18 s, MP4. Style: Playful, Confetti, Candy Gradient, Big Numbers.

## You get

- Three big counting numbers with decimals / suffix / thousands separators
- A 12-month timeline that places up to 6 milestones automatically
- Three top-moment cards and a thank-you end card with your handle

## Good for

- Creator year-end wraps
- Brand or small-shop annual recaps
- Community, podcast or team anniversaries

## Not for

- Serious financial or investor reporting
- Recaps that need real photos or video footage

## How to use

1. Ask the user for their content (or infer it from what they gave you). Map it onto the variables below; keep text lengths close to the defaults so the layout stays balanced. Leave unknown fields at their defaults only if they still make sense for the user's story, otherwise rewrite them.
2. Write the values to `vars.json` (a JSON object of `id: value`).
3. Render: `npx hyperframes render template -o out.mp4 --variables-file vars.json` (needs Node.js 22.19.0+ for HyperFrames 0.10.33 and FFmpeg; first run downloads the renderer). Use `-q draft` for a fast check.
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
| `brand` | string | Brand or creator | Crumb Club |
| `year` | string | Year | 2026 |
| `hello` | string | Opening sticker | Crumb Club wrapped |
| `hook` | string | Hook line | What a year we baked together. |
| `stat1` | string | Stat 1 (number\|suffix\|label\|decimals) | 2.4\|M\|views on our recipes\|1 |
| `stat2` | string | Stat 2 (number\|suffix\|label\|decimals) | 84\|\|brand-new recipes\|0 |
| `stat3` | string | Stat 3 (number\|suffix\|label\|decimals) | 38000\|\|new club members\|0 |
| `timelineTitle` | string | Timeline title | Month by month |
| `events` | string | Timeline events (month 1-12\|title\|note, 5 lines) | 2\|First live bake-along\|4,100 ovens on / 4\|100K subscr… |
| `momentsTitle` | string | Top moments title | Top moments |
| `moments` | string | Top moments (title\|stat, 3 lines) | The 3-ingredient brownie\|612K views / Mochi donut disast… |
| `thanks` | string | Thank-you line | Thank you |
| `outro` | string | Outro line | See you in the kitchen in 2027 |
| `handle` | string | Handle | @crumbclub |
| `colorA` | color | Pink | #ff4f9a |
| `colorB` | color | Orange | #ff9f1c |
| `colorC` | color | Violet | #7b5cff |
| `colorD` | color | Mint | #3ddc97 |

## Example requests

- Make a 2026 recap for my channel with 1.2M views, 40k new followers and 96 videos
- Make a year-end thank-you video for our coffee shop with a month-by-month list of openings and launches
- Turn these three stats and three highlights into a year-in-review clip
