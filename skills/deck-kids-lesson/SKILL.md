---
name: deck-kids-lesson
description: "Follow Drip from puddle to cloud in 11 illustrated slides for ages 7–10. A hundred-drop chart, a quiz and a rain-in-a-jar activity invite the class to join in. Edit text and notes in the browser, present full screen and export to PowerPoint or PDF. Use for Primary science and nature lessons, After-school clubs and family science talks, Museum kids' tours."
---

# Kids Illustrated Lesson Deck / 儿童插画课堂演示稿

Follow Drip from puddle to cloud in 11 illustrated slides for ages 7–10. A hundred-drop chart, a quiz and a rain-in-a-jar activity invite the class to join in. Edit text and notes in the browser, present full screen and export to PowerPoint or PDF.

水滴 Drip 和穿雨衣的小朋友带着 7 至 10 岁的孩子追踪一场雨。11 页插画课件包含百滴水图、循环示意、小测验和瓶中雨实验。在网页里编辑文字和备注，全屏演示，导出 PowerPoint 或 PDF。

11 slides at 1920×1080.

## Files

- `template/index.html` holds DECK, the layout functions and slide styles.
- `template/editor.js` provides reading, editing, presenting and export.
- `template/vendor/` includes fonts, licenses, media.js and the two export libraries.
- `template/build_media.py` bundles local media for offline use.

## Workflow

1. Start with a familiar puddle and turn the lesson goals into four questions.
2. Fill DECK with short explanations, chart labels, quiz options and activity steps. Give each slide a teacher prompt in notes.
3. Check the diagram and quiz key, then rehearse with the arrow keys and Esc.

The hundred-drop chart is a simplified model. Make the three groups total 100. Keep the zero-based quiz answer aligned with the teacher notes. Pupils answer aloud.


## Hand-over

- Open `template/index.html#print` and inspect every page for clipped text and overlaps. Keep the type names and field shapes in DECK intact.
- Open `template/index.html` to scroll. Click Edit or press E. Drag thumbnails to reorder, change text in place and review speaker notes. The side rail offers search, text styles and themes. Done returns to reading.
- Present uses full screen when available. Use arrow keys, Space or the sides of the slide to move and Esc to return.
- Export in the editor downloads PowerPoint (one 1920×1080 image per slide with separate speaker notes) or PDF. Write durable changes back into DECK before reloading. The editor keeps changes in memory only.

## Reproduce the showcase

When the user asks to reproduce the showcase as shipped: if `assets.json` exists, run Step 0 (`python3 scripts/fetch_assets.py`) first. Then build the bundled example exactly as it is, with no new text, images, timing or audio, and hand over the result.
Open the bundled deck and export PPTX or PDF, using the commands in "Hand-over" above.

## 照原样做出展示效果

用户要求原样做出展示效果时：如果有 `assets.json`，先做 Step 0（运行 `python3 scripts/fetch_assets.py`）。然后完全按包里的示例做，不加新文字、图片、节奏或音频，直接交付成品。
打开包内演示文稿并导出 PPTX 或 PDF，用上面「Hand-over」里的命令。

## Example requests

- Show third graders where rain comes from and ask them to draw the journey.
- Use the hundred-drop chart to discuss fresh water and add a question to each slide.
- Make a family lesson about rain in a jar and export a PDF.
