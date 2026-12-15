---
name: motion-film-ocean-doc-opener
description: "Make a cinematic opener for a documentary series. A 17-second nature documentary opener. The camera sinks from sunlit shafts at the surface past kelp and coral while a humpback whale glides behind an elegant serif title. Then an episode card with a depth counter, narration lines and a premiere end title. Use when the user asks for nature, science or travel documentary series; openers for video shows and podcasts."
---

# Ocean Documentary Series Opener / 海洋纪录片片头

A 17-second nature documentary opener. The camera sinks from sunlit shafts at the surface past kelp and coral while a humpback whale glides behind an elegant serif title. Then an episode card with a depth counter, narration lines and a premiere end title.

一段 17 秒的自然纪录片片头，镜头从海面光柱中缓缓下潜，穿过海藻林和珊瑚礁，一头座头鲸从衬线大标题后游过。之后是集数卡、深度计数、旁白字幕和首播信息结尾。

Format: 1920×1080, 17 s, MP4. Style: Cinematic, Underwater, Serif Titles, Illustrated.

## You get

- A layered illustrated underwater world with light shafts, marine snow, kelp, a humpback whale and three depths of coral reef
- An elegant serif series title, episode card and animated depth gauge
- Three narration lines, a narrator credit and a premiere end title

## Good for

- Nature, science or travel documentary series
- Openers for video shows and podcasts
- Ocean charities and aquarium campaigns

## Not for

- Trailers that need real footage
- Fast-cut sales promos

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
| `presenter` | string | Presenter line | A Tideline Films original |
| `narration1` | string | Narration line 1 | Two thirds of our world lies in a darkness we have barely… |
| `seriesTitle1` | string | Series title line 1 | The Blue |
| `seriesTitle2` | string | Series title line 2 (accent) | Silence |
| `seriesLine` | string | Series subline | A journey into the open ocean |
| `episodeNumber` | string | Episode number | 03 |
| `episodeTitle` | string | Episode title (use \| for the accent word) | Songs of the\|Abyss |
| `narration2` | string | Narration line 2 | Here, a single whale song can cross an entire ocean. |
| `depth` | number | Depth figure | 1240 |
| `depthLabel` | string | Depth label | metres below |
| `narration3` | string | Narration line 3 | This is their story. |
| `narrator` | string | Narrator credit | Narrated by Iris Calloway |
| `premiere` | string | Premiere line | Premieres Sunday · 9 PM |
| `studio` | string | Studio / channel | Tideline Films · Only on Tideline+ |
| `accent` | color | Accent (gold) | #e2c58c |
| `deepColor` | color | Deep water colour | #04203d |

## Example requests

- Make an opener for episode 2 of my coral reef series called City of Coral
- Make an opening for an ocean conservation film with three narration lines
- Change the gold to silver and set the premiere to Saturday 8 PM
