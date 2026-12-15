---
name: motion-film-planets-science-explainer
description: "Make a kids' science explainer that answers one big question. A 17-second kids' science explainer. A little astronaut measures the giant Sun against tiny Earth, the eight planets line up to true scale with labels that draw in, a fact counter rolls up, and the end card teases the next question. Use when the user asks for kids' science channels; classroom lesson openers; science centres and learning apps."
---

# Planets Science Explainer / 星球科普小课堂

A 17-second kids' science explainer. A little astronaut measures the giant Sun against tiny Earth, the eight planets line up to true scale with labels that draw in, a fact counter rolls up, and the end card teases the next question.

一条 17 秒的少儿科普短片，小宇航员拿着卷尺对比巨大的太阳和小小的地球，接着按真实比例排开八大行星并画出标签，再用数字滚动揭晓趣味事实，最后预告下一期问题。

Format: 1920×1080, 17 s, MP4. Style: Kids, Space, Illustrated, Playful.

## You get

- Shaded planets with Saturn's rings, Jupiter's red spot, Earth's clouds and a granulated Sun with corona
- A cute astronaut mascot and a true-to-scale planet lineup
- A rolling fact counter, three fact cards and a next-episode end card

## Good for

- Kids' science channels
- Classroom lesson openers
- Science centres and learning apps

## Not for

- Serious academic talks
- Content that needs real telescope imagery

## How to use

1. Ask the user for their content (or infer it from what they gave you). Map it onto the variables below; keep text lengths close to the defaults so the layout stays balanced. Leave unknown fields at their defaults only if they still make sense for the user's story, otherwise rewrite them.
2. Write the values to `vars.json` (a JSON object of `id: value`).
3. Render: `npx hyperframes render template -o out.mp4 --variables-file vars.json` (needs Node 22.19+ and ffmpeg; first run downloads the renderer). Use `-q draft` for a fast check.
4. Check a few frames; if a line overflows, shorten the text rather than editing the layout.
5. To change the look beyond the variables, edit `template/index.html` (HTML + GSAP; one paused timeline).

## Reproduce the showcase

When the user asks to reproduce the showcase as shipped: if `assets.json` exists, run Step 0 (`python3 scripts/fetch_assets.py`) first. Then build the bundled example exactly as it is, with no new text, images, timing or audio, and hand over the result.
Render the bundled composition with any bundled audio to MP4, using the commands in "How to use" above.

## 照原样做出展示效果

用户要求原样做出展示效果时：如果有 `assets.json`，先做 Step 0（运行 `python3 scripts/fetch_assets.py`）。然后完全按包里的示例做，不加新文字、图片、节奏或音频，直接交付成品。
将包内示例合成连同随附音频渲染为 MP4，用上面「How to use」里的命令。

## Variables

In vars.json, separate rows in `planets`, `bars` and `facts` with `\n`. The planet labels follow the fixed artwork from Mercury to Neptune.

| id | type | label | default |
|---|---|---|---|
| `channel` | string | Channel name | Little Big Universe |
| `episode` | string | Episode tag | Ep. 12 |
| `topic` | string | Topic line | Space questions |
| `question1` | string | Question line 1 | How big is |
| `question2` | string | Question line 2 (accent) | the Sun? |
| `hereLabel` | string | Earth label | ← us! |
| `lineupHead` | string | Lineup headline (\| marks accent) | Every planet, \|to scale |
| `lineupSub` | string | Lineup subline | The Sun is the giant on the left. Find the Earth! |
| `planets` | string | Planet labels (name\|diameter) | Mercury\|4,879 km<br>Venus\|12,104 km<br>Earth\|12,742 km<br>Mars\|6,779 km<br>Jupiter\|139,820 km<br>Saturn\|116,460 km<br>Uranus\|50,724 km<br>Neptune\|49,244 km |
| `counterKicker` | string | Counter kicker | Fun fact |
| `counter` | number | Counter value | 1300000 |
| `counterLabel` | string | Counter label | Earths could fit inside the Sun |
| `bars` | string | Width bars (label\|value\|relative) | Sun\|1,392,700 km\|109<br>Earth\|12,742 km\|1 |
| `factsHead` | string | Facts headline (\| marks accent) | Three more \|sunny facts |
| `facts` | string | Facts (value\|label) | 8 min\|for sunlight to reach Earth<br>5,500 °C\|on the surface of the Sun<br>99.8%\|of all the mass in our solar system |
| `nextLabel` | string | Next label | Next question |
| `nextQuestion` | string | Next question | Why does the Moon change shape? |
| `cta` | string | Call to action | New question every Friday |
| `accent` | color | Accent (sun yellow) | #ffd23f |
| `accent2` | color | Accent 2 | #ff6b4a |

## Example requests

- Make an episode called How big is Jupiter? with Jupiter facts
- Rename the channel Starry Questions and tease: Why is the sky blue?
- Make a solar system opener for a third-grade science class
