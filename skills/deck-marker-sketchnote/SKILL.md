---
name: deck-marker-sketchnote
description: "Tell a team retrospective in 10 hand-drawn slides. Yellow highlights, a road map, a bar chart and a weekly timeline show how a release process changed. Edit in the browser, present full screen and export to PowerPoint or PDF. Use this for Team retros and internal talks, Workshop and training kick-offs, Friendly how-we-work explainers."
---

# Marker Sketchnote Deck / 马克笔手绘笔记演示稿

Tell a team retrospective in 10 hand-drawn slides. Yellow highlights, a road map, a bar chart and a weekly timeline show how a release process changed. Edit in the browser, present full screen and export to PowerPoint or PDF. Tidewater Studio used to release once a quarter. The sample follows a late night at the office, the switch to weekly releases and the change in lead time and rollbacks.

用 10 页手绘笔记讲清一次团队复盘。黄色荧光笔圈出重点，路线图、柱状图和一周时间线串起发布流程。可在网页里编辑、全屏演示，导出 PowerPoint 或 PDF。 Tidewater Studio 以往每季度上线一次。示例从一次熬夜发布讲起，用交付周期和回滚比例解释团队为什么改成每周发布。

## Files

- Open `template/index.html` with the template folder intact. Its DECK object contains the sample data for the 1920 × 1080 slides.
- `template/editor.js` runs the bilingual editor, presentation and downloads. Use `?lang=zh` or `?lang=en` to override the browser language.
- `template/vendor/` contains the export libraries, their licenses and media.js. Run `python3 template/build_media.py` to rebuild embedded resources.

## Workflow

1. Start with one incident and explain how the team worked before and after it.
2. Fill the five agenda stops, quarterly release counts and three sticky notes. Write a short speaker note for each slide.
3. Check the bar heights against the counts, confirm the timeline and inspect highlighted words at every line break.

Keep the five agenda stops and three columns. Update the chart data and callout together. The lessons slide stores its visible cards in stickies and the speaker script in notes. Wrap a word in *stars* for yellow highlighting or _underscores_ for a handwritten accent. Change the data array in DECK to resize bars.

Open `template/index.html#print` in Chromium and review each page for wrapping, clipping and data accuracy. Verify the speaker notes against the user's material. Headings load Permanent Marker from Google Fonts. Offline they use bundled Patrick Hand, so line breaks may change.

## Hand over

Give the user the whole template folder. Open index.html and scroll to read. Press **E** or click **Edit** to change text, reorder slides by dragging, adjust the theme or update speaker notes. **Done** returns to reading. Copy lasting changes back into DECK before reloading.

Choose **Present** from either view. Use the arrow keys or Space to advance and Esc to return. In the editor, choose **Export** to download a PowerPoint file with a full-slide image and separate speaker notes on each page, or a PDF of the slides. Edit the text in the browser before exporting.

## Reproduce the showcase

When the user asks to reproduce the showcase as shipped: if `assets.json` exists, run Step 0 (`python3 scripts/fetch_assets.py`) first. Then build the bundled example exactly as it is, with no new text, images, timing or audio, and hand over the result.
Open the bundled deck and export PPTX or PDF, using the commands in "Hand over" above.

## 照原样做出展示效果

用户要求原样做出展示效果时：如果有 `assets.json`，先做 Step 0（运行 `python3 scripts/fetch_assets.py`）。然后完全按包里的示例做，不加新文字、图片、节奏或音频，直接交付成品。
打开包内演示文稿并导出 PPTX 或 PDF，用上面「Hand over」里的命令。

## Example requests

- Sketch our move from quarterly to weekly releases and highlight the rollback rate.
- Map the first week for new hires in ten slides and end with three sticky notes.
- Open our workshop with findings from five interviews and chart the most common problems.
