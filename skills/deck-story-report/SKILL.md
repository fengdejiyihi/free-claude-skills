---
name: deck-story-report
description: "Turn your company's story into a report deck that narrates itself. A 10-slide company story report on warm white. Huge black headlines, people photos with floating white fact cards, and small source notes on every slide. The sample follows a local food box from one garage to 41,000 kitchens, with a timeline, numbers, a growth chart and partner stories. Open it with ?play and it advances on its own with sentence-by-sentence subtitles, and plays voice-over files when you add them. Use when the user asks for annual; anniversary and impact reports; brand stories and investor updates."
---

<!-- relay-assets-step -->
## Step 0: get the showcase assets

This Skill's images, audio and video clips are hosted on AI Relay, not inside the zip. Before anything else, run
`python3 scripts/fetch_assets.py` from this Skill's folder. It downloads every file listed in `assets.json` to its
path and checks each sha256, so you work with exactly the files used for the showcase. If it fails with 401, 402 or 403,
ask the user to reinstall this Skill from AI Relay (the download key is tied to their account).

# Narrated Story Report Deck / 有声故事汇报 PPT

A 10-slide company story report on warm white. Huge black headlines, people photos with floating white fact cards, and small source notes on every slide. The sample follows a local food box from one garage to 41,000 kitchens, with a timeline, numbers, a growth chart and partner stories. Open it with ?play and it advances on its own with sentence-by-sentence subtitles, and plays voice-over files when you add them.

一份 10 页的公司故事汇报：暖白底、超大黑色标题，右侧是人物照片和浮动的白色数据卡，每页底部有小字数据来源。示例讲一家社区食品订阅盒从车库到 4.1 万个家庭的故事，含时间线、数字、增长图和合作伙伴故事；打开 ?play 模式就会自动翻页、逐句显示旁白字幕，放入配音文件还能直接播放。

Format: HTML slide deck, 10 slides at 1920×1080. Style: Editorial, Photo, Narrated, Report.

## You get

- Three matching editorial people photos generated with GPT Image (fictional people) and checked one by one
- A finished 10-slide story report with floating fact cards
- a timeline
- number cards
- a growth chart
- partner quotes and source notes
- A ?play narrated mode with auto-advance and subtitles, optional per-slide voice-over vo_NN.mp3, and export_pptx.py for PowerPoint with notes

## Good for

- Annual
- anniversary and impact reports
- Brand stories and investor updates
- All-hands growth recaps

## Not for

- Dense financial statements
- Kids or cartoon-style content

## Generate the artwork first (GPT Image)

1. Ask for (or infer) the company story: founding moment, 4–6 milestones, 4 headline numbers with sources, 2–3 real roles to feature (founder, partner, customer). Write the 10-slide outline and the narration first — one short paragraph of notes per slide.
2. Photo prompts (one per featured person, fictional, never a real person): 'editorial documentary photo, warm window or golden-hour light, natural skin texture, shallow depth of field, candid moment, muted warm palette, 35mm, no text, no logos'. Add role, setting and action; vary age, gender and ethnicity across the set. Landscape 1536x1024, subject in the middle third so both tall and wide crops work.
3. Generate with GPT Image (in Codex just ask it to generate and save the image); attach image 1 as a light/colour reference for the others.
4. Check: hands and fingers, eyes and teeth, no warped text or logos on clothes, believable objects, face not near the crop edges; regenerate (max 2 retries) on any fail. Save as assets/NN.jpg (≈1536 wide, JPG q≈84, < 500 KB).
5. Edit only the DECK object: headlines (*word* = accent), fact cards, numbers, chart data, source lines, img + pos (object-position) and notes. Open index.html#print to check every slide.
6. Optional voice: if the user has a TTS tool (OpenAI TTS, ElevenLabs …), generate one MP3 per slide from DECK.slides[n].notes and save as assets/vo_01.mp3, vo_02.mp3 …; index.html?play then plays each file and advances when it ends (without files it reads at ~2.6 words/s with subtitles only).
7. Export: run `python3 export_pptx.py` for a PowerPoint with the narration in the speaker notes.

## How to use

1. Open `template/index.html`. All copy lives in the `DECK` data object at the top of the script: rewrite it with the user's content (same structure; add or remove slides of the existing types).
2. Keep headlines short (they are set large); move detail into the body fields.
3. Open the file in a browser to present (arrow keys / click). For a PDF, open `index.html#print` and print to PDF at 1920×1080, or screenshot each `.slide` with Playwright.
4. Restyle only through the CSS variables at the top of the style block, so the art direction stays consistent.
5. For PowerPoint: run `python3 template/export_pptx.py` (needs python-pptx + Playwright) to get an editable-notes .pptx with one slide per page and the speaker notes from `DECK`.

## Reproduce the showcase

When the user asks to reproduce the showcase as shipped: if `assets.json` exists, run Step 0 (`python3 scripts/fetch_assets.py`) first. Then build the bundled example exactly as it is, with no new text, images, timing or audio, and hand over the result.
Open the bundled deck and export PPTX or PDF, using the commands in "How to use" above.

## 照原样做出展示效果

用户要求原样做出展示效果时：如果有 `assets.json`，先做 Step 0（运行 `python3 scripts/fetch_assets.py`）。然后完全按包里的示例做，不加新文字、图片、节奏或音频，直接交付成品。
打开包内演示文稿并导出 PPTX 或 PDF，用上面「How to use」里的命令。

## Example requests

- Make a narrated report on how our bakery grew from a market stall to three shops in 5 years
- Make an annual impact report for our nonprofit with partner photos and source notes
- Make a 10th-anniversary brand story deck and generate English voice-over for every slide
