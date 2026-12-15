# 免费 Claude Skills：视频、网站、幻灯片和图片

[English](README.md) | **简体中文**

18 个免费的 Agent Skill，做出来的是**成品**，不是代码片段：短片、多页网站、可编辑的幻灯片和成套图片。每个文件夹都是一个能直接用的 `SKILL.md`，适用于 Claude Code、Codex、Cursor 等 AI 编程助手。

每个 Skill 的演示，以及另外 400 多个 Skill，都在 **[relay.dreamcavy.com](https://relay.dreamcavy.com/zh?ref=github)**。

## 安装

**Claude Code（一次装好 18 个）：**

```
/plugin marketplace add fengdejiyihi/free-claude-skills
/plugin install free-creative-skills@dreamcavy-skills
```

**Codex、Cursor 等其他助手（18 个）：**

```
npx skills add fengdejiyihi/free-claude-skills
```

**任意助手，单装一个：** 把下面这句话贴进 Claude Code、Codex 或 Cursor，把 `<slug>` 换成 Skill 的名字：

```
Read relay.dreamcavy.com/skills/<slug> and follow the instructions to install the skill.
```

**手动安装：** 把 `skills/` 里的文件夹复制到助手的 skills 目录（Claude Code 是 `~/.claude/skills/`）。

## 网站

| Skill | 做出来的东西 | 演示 |
| --- | --- | --- |
| [`arch-reveal-hotel-hero`](skills/arch-reveal-hotel-hero) | **拱门揭幕酒店首屏**。可离线打开的酒店首页首屏，四间客房透过一道金边拱门依次展开。 | [观看](https://relay.dreamcavy.com/zh/skills/arch-reveal-hotel-hero?ref=github) |
| [`exploded-earbuds-hero`](skills/exploded-earbuds-hero) | **耳机爆炸图首屏**。访客拖动就能把耳机拆成七个带标注的零件，再拼回去。 | [观看](https://relay.dreamcavy.com/zh/skills/exploded-earbuds-hero?ref=github) |
| [`prism-scent-hero`](skills/prism-scent-hero) | **棱镜香水首屏**。拖动水晶香水瓶，让一道光谱扫过墙面，可选三种香型。 | [观看](https://relay.dreamcavy.com/zh/skills/prism-scent-hero?ref=github) |
| [`web-cobalt-designer`](skills/web-cobalt-designer) | **钴蓝自由设计师网站**。自由设计师个人站，含服务、可筛选的作品墙、流程、客户评价和联系方式。 | [观看](https://relay.dreamcavy.com/zh/skills/web-cobalt-designer?ref=github) |
| [`web-anime-character-stage`](skills/web-anime-character-stage) | **互动动漫角色舞台**。一个原创动漫角色，会呼吸、眨眼、跟着鼠标转头，还会用对话气泡说话。 | [观看](https://relay.dreamcavy.com/zh/skills/web-anime-character-stage?ref=github) |
| [`valley-scroll-journey`](skills/valley-scroll-journey) | **山谷滚动之旅**。随页面滚动，同一座山谷从清晨走到夜晚的滚动首屏。 | [观看](https://relay.dreamcavy.com/zh/skills/valley-scroll-journey?ref=github) |

## 视频

| Skill | 做出来的东西 | 演示 |
| --- | --- | --- |
| [`motion-film-oscilloscope-music`](skills/motion-film-oscilloscope-music) | **示波器音乐短片**。35 秒音乐预告，一道绿色示波器光束跟着节奏作画。 | [观看](https://relay.dreamcavy.com/zh/skills/motion-film-oscilloscope-music?ref=github) |
| [`motion-film-year-in-review`](skills/motion-film-year-in-review) | **彩纸年度回顾**。18 秒年终回顾，含滚动数字、12 个月时间线和感谢卡片。 | [观看](https://relay.dreamcavy.com/zh/skills/motion-film-year-in-review?ref=github) |
| [`motion-film-travel-diary`](skills/motion-film-travel-diary) | **旅行日记片头**。18 秒手账风旅行 Vlog 片头，含航线、航班显示屏和明信片。 | [观看](https://relay.dreamcavy.com/zh/skills/motion-film-travel-diary?ref=github) |
| [`motion-film-plush-mascot-launch`](skills/motion-film-plush-mascot-launch) | **毛绒吉祥物发布片**。16 秒发布视频，三只毛绒吉祥物介绍你产品的卖点。 | [观看](https://relay.dreamcavy.com/zh/skills/motion-film-plush-mascot-launch?ref=github) |
| [`motion-film-planets-science-explainer`](skills/motion-film-planets-science-explainer) | **行星科普短片**。17 秒儿童科普视频，按比例比较太阳、地球和八大行星。 | [观看](https://relay.dreamcavy.com/zh/skills/motion-film-planets-science-explainer?ref=github) |
| [`motion-film-ocean-doc-opener`](skills/motion-film-ocean-doc-opener) | **海洋纪录片片头**。17 秒自然纪录片片头，镜头下沉，穿过海带林、珊瑚和一头座头鲸。 | [观看](https://relay.dreamcavy.com/zh/skills/motion-film-ocean-doc-opener?ref=github) |

## 幻灯片

| Skill | 做出来的东西 | 演示 |
| --- | --- | --- |
| [`deck-marker-sketchnote`](skills/deck-marker-sketchnote) | **马克笔手绘笔记幻灯片**。10 页手绘风团队复盘幻灯片，可在浏览器里编辑，能导出 PowerPoint 或 PDF。 | [观看](https://relay.dreamcavy.com/zh/skills/deck-marker-sketchnote?ref=github) |
| [`deck-kids-lesson`](skills/deck-kids-lesson) | **儿童插画课件**。11 页插画课件，适合 7 到 10 岁，讲一滴水从水坑到云朵的旅程。 | [观看](https://relay.dreamcavy.com/zh/skills/deck-kids-lesson?ref=github) |
| [`deck-story-report`](skills/deck-story-report) | **故事式汇报幻灯片**。10 页公司故事汇报，带图片数据卡片，可选自动播放。 | [观看](https://relay.dreamcavy.com/zh/skills/deck-story-report?ref=github) |

## 图片

| Skill | 做出来的东西 | 演示 |
| --- | --- | --- |
| [`image-video-thumbnail-bold`](skills/image-video-thumbnail-bold) | **醒目视频封面套件**。YouTube 风格封面，粗描边大标题、主持人和标注，四种风格。 | [观看](https://relay.dreamcavy.com/zh/skills/image-video-thumbnail-bold?ref=github) |
| [`image-field-kit-exploded`](skills/image-field-kit-exploded) | **装备爆炸图**。四张爆炸图技术海报，零件标注和引线都能编辑。 | [观看](https://relay.dreamcavy.com/zh/skills/image-field-kit-exploded?ref=github) |
| [`image-blue-hour-boards`](skills/image-blue-hour-boards) | **蓝调时刻分镜板**。四张电影感 2x2 分镜，镜头备注和色卡都能编辑。 | [观看](https://relay.dreamcavy.com/zh/skills/image-blue-hour-boards?ref=github) |

## 更多

这些是免费的。完整库有 400 多个 Skill，涵盖短片、网站、幻灯片和图片，带演示视频和全部展示素材：[relay.dreamcavy.com](https://relay.dreamcavy.com/zh?ref=github)。

每个 Skill 文件夹里都有自己的许可说明（LICENSE 或 NOTICE 文件）。
