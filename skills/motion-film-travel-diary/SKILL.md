---
name: motion-film-travel-diary
description: "Make a scrapbook-style intro for your trip vlog. A dashed flight route draws itself between two hand-drawn skylines on kraft and cream paper, a split-flap departure board flips to your destination, and the film opens onto a big illustrated sunset title. Polaroid postcards, a day-by-day plan and a warm channel end card follow. Use when the user asks for travel vlog intros; trip itinerary and guide posts; destination teasers for small travel brands."
---

# Travel Diary Intro / 手绘旅行日记片头

A dashed flight route draws itself between two hand-drawn skylines on kraft and cream paper, a split-flap departure board flips to your destination, and the film opens onto a big illustrated sunset title. Polaroid postcards, a day-by-day plan and a warm channel end card follow.

牛皮纸与奶油色手账页上，两座手绘城市天际线之间画出虚线航线，机场翻牌显示目的地，再推进到大标题落日风景。随后是拍立得照片墙、逐日行程和温暖的频道结尾卡。

Format: 1920×1080, 18 s, MP4. Style: Scrapbook, Hand-drawn, Paper Texture, Warm.

## You get

- Six scenes: route, departure board, hero title, polaroids, itinerary and end card
- Every illustration is drawn in SVG, so no footage is needed
- Cities, dates, flight, captions and itinerary are all editable

## Good for

- Travel vlog intros
- Trip itinerary and guide posts
- Destination teasers for small travel brands

## Not for

- Montages built from real photos or footage
- Formal business travel reports

## How to use

1. Ask the user for their content (or infer it from what they gave you). Map it onto the variables below; keep text lengths close to the defaults so the layout stays balanced. Leave unknown fields at their defaults only if they still make sense for the user's story, otherwise rewrite them.
2. Write the values to `vars.json` (a JSON object of `id: value`).
3. Render: `npx hyperframes render template -o out.mp4 --variables-file vars.json` (needs Node 18+ and ffmpeg; first run downloads the renderer). Use `-q draft` for a fast check.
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
| `channel` | string | Channel name | Slow Miles |
| `diaryNo` | string | Diary label | Trip diary No. 07 |
| `fromCity` | string | From city | Amsterdam |
| `fromCode` | string | From code | AMS |
| `toCity` | string | Destination (hero title) | Lisbon |
| `toCode` | string | Destination code | LIS |
| `boardName` | string | Departure board text (max 10 letters) | LISBOA |
| `flight` | string | Flight number | SM 207 |
| `departs` | string | Departure time | 07:40 |
| `gate` | string | Gate | B4 |
| `status` | string | Board status | BOARDING |
| `dates` | string | Trip dates | May 2026 · 7 days |
| `heroSub` | string | Hero subtitle | Tiles, trams and the Atlantic light |
| `photosTitle` | string | Photos title | Postcards from the week |
| `captions` | string | Photo captions (one per line) | Tram 28, 8 a.m. / Cliffs at Cabo da Roca / Rooftops befor… |
| `planTitle` | string | Itinerary title | The plan |
| `days` | string | Itinerary (Day: plan, one per line, max 5) | Day 1: Alfama lanes and a fado night / Day 2: Belém, past… |
| `endLine` | string | End line | New episode every Sunday |
| `cta` | string | Call to action | Subscribe · @slowmiles |
| `accentColor` | color | Accent | #c8553d |
| `paperColor` | color | Paper | #f5ecd9 |

## Example requests

- Make an intro for my 5-day Shanghai to Kyoto trip vlog
- Make a teaser for our Iceland road trip with captions for black sand beach, glacier and northern lights
- Turn our honeymoon itinerary into a scrapbook-style video
