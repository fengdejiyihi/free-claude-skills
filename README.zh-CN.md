<h1 align="center">Free Claude Skills</h1>

<p align="center"><b>18 个免费 Agent Skill，直接做出成品：短片、网站、幻灯片和成套图片。</b></p>
<p align="center">18 free Agent Skills that hand you finished work. <a href="README.md">English</a></p>

<p align="center">
  <a href="https://relay.dreamcavy.com/zh/skills/motion-film-ocean-doc-opener?ref=github"><img src="https://relay.dreamcavy.com/media/skills/aa183240eb6bce076cfa4f3e6e26d3ca19b7e2d5e2d3b65309d52d34d371f3e2.webp" width="32%" alt="motion-film-ocean-doc-opener"></a>
  <a href="https://relay.dreamcavy.com/zh/skills/valley-scroll-journey?ref=github"><img src="https://relay.dreamcavy.com/media/skills/910af6bc8ab241eb9252747b13c6d5b4a8cf268fea3c7608b75b6c9569c45dc3.webp" width="32%" alt="valley-scroll-journey"></a>
  <a href="https://relay.dreamcavy.com/zh/skills/deck-kids-lesson?ref=github"><img src="https://relay.dreamcavy.com/media/skills/e7d1f5d6b9dc2ea65889a9c2d09a7fc1585ef706c86d1232ca22bdfeba5a8abc.webp" width="32%" alt="deck-kids-lesson"></a>
</p>

<p align="center">这 18 个免费，完整库 400+ 个 Skill 在 <a href="https://relay.dreamcavy.com/zh?ref=github">relay.dreamcavy.com</a>，12 月 26 日前半价。</p>

<p align="center">
  <a href="https://relay.dreamcavy.com/zh?ref=github"><img src="https://img.shields.io/badge/%E7%9C%8B%E5%85%A8%E9%83%A8%E6%BC%94%E7%A4%BA-relay.dreamcavy.com-111?style=for-the-badge" alt="看全部演示"></a>
  <a href="https://relay.dreamcavy.com/en?ref=github"><img src="https://img.shields.io/badge/English_site-demos-111?style=for-the-badge" alt="English site"></a>
  <a href="https://github.com/fengdejiyihi/free-claude-skills/stargazers"><img src="https://img.shields.io/github/stars/fengdejiyihi/free-claude-skills?style=for-the-badge" alt="GitHub stars"></a>
</p>

> [!NOTE]
> 为 Claude Code 制作；每个文件夹都是普通的 `SKILL.md`，Codex、Cursor 等助手也能读。短片、网站和幻灯片会在你电脑上生成真实文件，跑一次要几分钟，也会用掉不少 token。

## 最新

- **2026-12-15**：首次发布，18 个免费 Skill：6 个网站、6 个短片、3 套幻灯片和 3 套图片。见[全部 Skill](#全部-skill)。

## 怎么用

1. 从[下面的列表](#全部-skill)**挑一个 Skill**。
2. **看它的演示**，知道成品长什么样。
3. 用大白话**让你的助手**做一个你自己的版本：

```
用 motion-film-travel-diary 给我的里斯本旅行 Vlog 做个片头，5 天，3 座城市。
```

> 用 valley-scroll-journey 给我的山间民宿做一个滚动首屏，从日出到夜晚。

> 用 deck-kids-lesson 做一个 10 页的课件，给 8 岁小朋友讲蜜蜂怎么酿蜜。

## 安装

**Claude Code（推荐，一次装好 18 个）：**

```
/plugin marketplace add fengdejiyihi/free-claude-skills
/plugin install free-creative-skills@dreamcavy-skills
```

**Codex、Cursor 等其他助手（18 个）：**

```
npx skills add fengdejiyihi/free-claude-skills
```

**任意助手，单装一个：** 把下面这句话贴给助手，把 `<slug>` 换成 Skill 的名字：

```
Read relay.dreamcavy.com/skills/<slug> and follow the instructions to install the skill.
```

**手动安装：** 克隆本仓库，把 `skills/` 里的文件夹复制到助手的 skills 目录（Claude Code 是 `~/.claude/skills/`）。

```
git clone https://github.com/fengdejiyihi/free-claude-skills.git
```

### 更新或卸载

```
/plugin marketplace update dreamcavy-skills
/plugin uninstall free-creative-skills@dreamcavy-skills
```

## 开始前

- **工具：** Node.js 18+ 和 Python 3.9+。短片还要 FFmpeg，部分短片要 Node 22.19+，Skill 里会写明。
- **检查和导出：** 本机 Chrome 加 Playwright，用来截图、渲染画面、导出 PowerPoint 或 PDF。
- **展示素材：** 想原样做出演示效果，Skill 会先运行 `python3 scripts/fetch_assets.py` 下载图片。
- **时间和 token：** 一部短片或一个完整网站，每次要跑几分钟。先给简短的要求，满意第一版后再加细节。

## 全部 Skill

[网站](#网站) · [短片](#短片) · [幻灯片](#幻灯片) · [成套图片](#成套图片)

### 网站

能离线打开的互动页面：酒店、产品和作品集首屏，还有一个会动的动漫角色。

<table>
<tr>
<td width="33%" valign="top"><a href="https://relay.dreamcavy.com/zh/skills/arch-reveal-hotel-hero?ref=github"><img src="https://relay.dreamcavy.com/media/skills/85d70775818d9fbd6577c136e38b00272b25a5eadfa8c79eb1c1e89a53ded009.webp" alt="拱门揭幕酒店首屏" width="100%"></a><br><b><a href="https://relay.dreamcavy.com/zh/skills/arch-reveal-hotel-hero?ref=github">拱门揭幕酒店首屏</a></b><br><sub>可离线打开的酒店首页首屏，四间客房透过一道金边拱门依次展开。</sub><br><sub><a href="https://relay.dreamcavy.com/zh/skills/arch-reveal-hotel-hero?ref=github">看演示</a> · <a href="skills/arch-reveal-hotel-hero"><code>arch-reveal-hotel-hero</code></a></sub></td>
<td width="33%" valign="top"><a href="https://relay.dreamcavy.com/zh/skills/exploded-earbuds-hero?ref=github"><img src="https://relay.dreamcavy.com/media/skills/fe59f201e590683b91e04544deb8636fca18bd369f247c4900c38b6f3ceca03f.webp" alt="耳机爆炸图首屏" width="100%"></a><br><b><a href="https://relay.dreamcavy.com/zh/skills/exploded-earbuds-hero?ref=github">耳机爆炸图首屏</a></b><br><sub>访客拖动就能把耳机拆成七个带标注的零件，再拼回去。</sub><br><sub><a href="https://relay.dreamcavy.com/zh/skills/exploded-earbuds-hero?ref=github">看演示</a> · <a href="skills/exploded-earbuds-hero"><code>exploded-earbuds-hero</code></a></sub></td>
<td width="33%" valign="top"><a href="https://relay.dreamcavy.com/zh/skills/prism-scent-hero?ref=github"><img src="https://relay.dreamcavy.com/media/skills/2e170e52eae2518e9de2920d4c251318f6adf2b41683655791c528f7c02ec80d.webp" alt="棱镜香水首屏" width="100%"></a><br><b><a href="https://relay.dreamcavy.com/zh/skills/prism-scent-hero?ref=github">棱镜香水首屏</a></b><br><sub>拖动水晶香水瓶，让一道光谱扫过墙面，可选三种香型。</sub><br><sub><a href="https://relay.dreamcavy.com/zh/skills/prism-scent-hero?ref=github">看演示</a> · <a href="skills/prism-scent-hero"><code>prism-scent-hero</code></a></sub></td>
</tr>
<tr>
<td width="33%" valign="top"><a href="https://relay.dreamcavy.com/zh/skills/web-cobalt-designer?ref=github"><img src="https://relay.dreamcavy.com/media/skills/113465ae61fe08fcceb343e0294e1959d4f022eea3dc952ec6e7b971a8efdccd.webp" alt="钴蓝自由设计师网站" width="100%"></a><br><b><a href="https://relay.dreamcavy.com/zh/skills/web-cobalt-designer?ref=github">钴蓝自由设计师网站</a></b><br><sub>自由设计师个人站，含服务、可筛选的作品墙、流程、客户评价和联系方式。</sub><br><sub><a href="https://relay.dreamcavy.com/zh/skills/web-cobalt-designer?ref=github">看演示</a> · <a href="skills/web-cobalt-designer"><code>web-cobalt-designer</code></a></sub></td>
<td width="33%" valign="top"><a href="https://relay.dreamcavy.com/zh/skills/web-anime-character-stage?ref=github"><img src="https://relay.dreamcavy.com/media/skills/1720d337497f74fab32c68bd05064ffdb2c3b00bbee7764951acdeff6fe5e550.webp" alt="互动动漫角色舞台" width="100%"></a><br><b><a href="https://relay.dreamcavy.com/zh/skills/web-anime-character-stage?ref=github">互动动漫角色舞台</a></b><br><sub>一个原创动漫角色，会呼吸、眨眼、跟着鼠标转头，还会用对话气泡说话。</sub><br><sub><a href="https://relay.dreamcavy.com/zh/skills/web-anime-character-stage?ref=github">看演示</a> · <a href="skills/web-anime-character-stage"><code>web-anime-character-stage</code></a></sub></td>
<td width="33%" valign="top"><a href="https://relay.dreamcavy.com/zh/skills/valley-scroll-journey?ref=github"><img src="https://relay.dreamcavy.com/media/skills/910af6bc8ab241eb9252747b13c6d5b4a8cf268fea3c7608b75b6c9569c45dc3.webp" alt="山谷滚动之旅" width="100%"></a><br><b><a href="https://relay.dreamcavy.com/zh/skills/valley-scroll-journey?ref=github">山谷滚动之旅</a></b><br><sub>随页面滚动，同一座山谷从清晨走到夜晚的滚动首屏。</sub><br><sub><a href="https://relay.dreamcavy.com/zh/skills/valley-scroll-journey?ref=github">看演示</a> · <a href="skills/valley-scroll-journey"><code>valley-scroll-journey</code></a></sub></td>
</tr>
</table>

### 短片

16 到 35 秒的短片，用 HTML 时间线渲染成 MP4：音乐、回顾、发布、科普和自然。

<table>
<tr>
<td width="33%" valign="top"><a href="https://relay.dreamcavy.com/zh/skills/motion-film-oscilloscope-music?ref=github"><img src="https://relay.dreamcavy.com/media/skills/db93b1c9a660885ee58c3392dac439d7d78c89ba4a0d3baef8f2c7470f7050f8.webp" alt="示波器音乐短片" width="100%"></a><br><b><a href="https://relay.dreamcavy.com/zh/skills/motion-film-oscilloscope-music?ref=github">示波器音乐短片</a></b><br><sub>35 秒音乐预告，一道绿色示波器光束跟着节奏作画。</sub><br><sub><a href="https://relay.dreamcavy.com/zh/skills/motion-film-oscilloscope-music?ref=github">看演示</a> · <a href="skills/motion-film-oscilloscope-music"><code>motion-film-oscilloscope-music</code></a></sub></td>
<td width="33%" valign="top"><a href="https://relay.dreamcavy.com/zh/skills/motion-film-year-in-review?ref=github"><img src="https://relay.dreamcavy.com/media/skills/f848c0d33ccb0a034752ab3fa06a7c65dcfb0cc4071bb67a9020fe04b629a32d.webp" alt="彩纸年度回顾" width="100%"></a><br><b><a href="https://relay.dreamcavy.com/zh/skills/motion-film-year-in-review?ref=github">彩纸年度回顾</a></b><br><sub>18 秒年终回顾，含滚动数字、12 个月时间线和感谢卡片。</sub><br><sub><a href="https://relay.dreamcavy.com/zh/skills/motion-film-year-in-review?ref=github">看演示</a> · <a href="skills/motion-film-year-in-review"><code>motion-film-year-in-review</code></a></sub></td>
<td width="33%" valign="top"><a href="https://relay.dreamcavy.com/zh/skills/motion-film-travel-diary?ref=github"><img src="https://relay.dreamcavy.com/media/skills/c3b7cab53586dba9514079071d4d1c61a07034151df7e0176fe84ea00b9c7d33.webp" alt="旅行日记片头" width="100%"></a><br><b><a href="https://relay.dreamcavy.com/zh/skills/motion-film-travel-diary?ref=github">旅行日记片头</a></b><br><sub>18 秒手账风旅行 Vlog 片头，含航线、航班显示屏和明信片。</sub><br><sub><a href="https://relay.dreamcavy.com/zh/skills/motion-film-travel-diary?ref=github">看演示</a> · <a href="skills/motion-film-travel-diary"><code>motion-film-travel-diary</code></a></sub></td>
</tr>
<tr>
<td width="33%" valign="top"><a href="https://relay.dreamcavy.com/zh/skills/motion-film-plush-mascot-launch?ref=github"><img src="https://relay.dreamcavy.com/media/skills/4a0fa1df333547818c0efe8ca0052c102de931ca43e793de5849ca3c35cf54eb.webp" alt="毛绒吉祥物发布片" width="100%"></a><br><b><a href="https://relay.dreamcavy.com/zh/skills/motion-film-plush-mascot-launch?ref=github">毛绒吉祥物发布片</a></b><br><sub>16 秒发布视频，三只毛绒吉祥物介绍你产品的卖点。</sub><br><sub><a href="https://relay.dreamcavy.com/zh/skills/motion-film-plush-mascot-launch?ref=github">看演示</a> · <a href="skills/motion-film-plush-mascot-launch"><code>motion-film-plush-mascot-launch</code></a></sub></td>
<td width="33%" valign="top"><a href="https://relay.dreamcavy.com/zh/skills/motion-film-planets-science-explainer?ref=github"><img src="https://relay.dreamcavy.com/media/skills/8e7794040eed651ddc721019c2b9b78c941736eecc2f5ef11d41a6764d26ef24.webp" alt="行星科普短片" width="100%"></a><br><b><a href="https://relay.dreamcavy.com/zh/skills/motion-film-planets-science-explainer?ref=github">行星科普短片</a></b><br><sub>17 秒儿童科普视频，按比例比较太阳、地球和八大行星。</sub><br><sub><a href="https://relay.dreamcavy.com/zh/skills/motion-film-planets-science-explainer?ref=github">看演示</a> · <a href="skills/motion-film-planets-science-explainer"><code>motion-film-planets-science-explainer</code></a></sub></td>
<td width="33%" valign="top"><a href="https://relay.dreamcavy.com/zh/skills/motion-film-ocean-doc-opener?ref=github"><img src="https://relay.dreamcavy.com/media/skills/aa183240eb6bce076cfa4f3e6e26d3ca19b7e2d5e2d3b65309d52d34d371f3e2.webp" alt="海洋纪录片片头" width="100%"></a><br><b><a href="https://relay.dreamcavy.com/zh/skills/motion-film-ocean-doc-opener?ref=github">海洋纪录片片头</a></b><br><sub>17 秒自然纪录片片头，镜头下沉，穿过海带林、珊瑚和一头座头鲸。</sub><br><sub><a href="https://relay.dreamcavy.com/zh/skills/motion-film-ocean-doc-opener?ref=github">看演示</a> · <a href="skills/motion-film-ocean-doc-opener"><code>motion-film-ocean-doc-opener</code></a></sub></td>
</tr>
</table>

### 幻灯片

能在浏览器里直接改的幻灯片，可导出 PowerPoint 或 PDF。

<table>
<tr>
<td width="33%" valign="top"><a href="https://relay.dreamcavy.com/zh/skills/deck-marker-sketchnote?ref=github"><img src="https://relay.dreamcavy.com/media/skills/d354b59e4e366bd7fca261a642481b5794fabd82872d65e36007703896bd2d68.webp" alt="马克笔手绘笔记幻灯片" width="100%"></a><br><b><a href="https://relay.dreamcavy.com/zh/skills/deck-marker-sketchnote?ref=github">马克笔手绘笔记幻灯片</a></b><br><sub>10 页手绘风团队复盘幻灯片，可在浏览器里编辑，能导出 PowerPoint 或 PDF。</sub><br><sub><a href="https://relay.dreamcavy.com/zh/skills/deck-marker-sketchnote?ref=github">看演示</a> · <a href="skills/deck-marker-sketchnote"><code>deck-marker-sketchnote</code></a></sub></td>
<td width="33%" valign="top"><a href="https://relay.dreamcavy.com/zh/skills/deck-kids-lesson?ref=github"><img src="https://relay.dreamcavy.com/media/skills/e7d1f5d6b9dc2ea65889a9c2d09a7fc1585ef706c86d1232ca22bdfeba5a8abc.webp" alt="儿童插画课件" width="100%"></a><br><b><a href="https://relay.dreamcavy.com/zh/skills/deck-kids-lesson?ref=github">儿童插画课件</a></b><br><sub>11 页插画课件，适合 7 到 10 岁，讲一滴水从水坑到云朵的旅程。</sub><br><sub><a href="https://relay.dreamcavy.com/zh/skills/deck-kids-lesson?ref=github">看演示</a> · <a href="skills/deck-kids-lesson"><code>deck-kids-lesson</code></a></sub></td>
<td width="33%" valign="top"><a href="https://relay.dreamcavy.com/zh/skills/deck-story-report?ref=github"><img src="https://relay.dreamcavy.com/media/skills/c49c6a5ba2de71727c7edb8467085b318bbd2521f45b6d0e0866928c3a91a7cb.webp" alt="故事式汇报幻灯片" width="100%"></a><br><b><a href="https://relay.dreamcavy.com/zh/skills/deck-story-report?ref=github">故事式汇报幻灯片</a></b><br><sub>10 页公司故事汇报，带图片数据卡片，可选自动播放。</sub><br><sub><a href="https://relay.dreamcavy.com/zh/skills/deck-story-report?ref=github">看演示</a> · <a href="skills/deck-story-report"><code>deck-story-report</code></a></sub></td>
</tr>
</table>

### 成套图片

每套四张的海报、封面或分镜，上面的文字还能改。

<table>
<tr>
<td width="33%" valign="top"><a href="https://relay.dreamcavy.com/zh/skills/image-video-thumbnail-bold?ref=github"><img src="https://relay.dreamcavy.com/media/skills/3593ecace9ff310d4ef8b7b2dd313e414733772ceb14f5588ac656f9e18f9c92.webp" alt="醒目视频封面套件" width="100%"></a><br><b><a href="https://relay.dreamcavy.com/zh/skills/image-video-thumbnail-bold?ref=github">醒目视频封面套件</a></b><br><sub>YouTube 风格封面，粗描边大标题、主持人和标注，四种风格。</sub><br><sub><a href="https://relay.dreamcavy.com/zh/skills/image-video-thumbnail-bold?ref=github">看演示</a> · <a href="skills/image-video-thumbnail-bold"><code>image-video-thumbnail-bold</code></a></sub></td>
<td width="33%" valign="top"><a href="https://relay.dreamcavy.com/zh/skills/image-field-kit-exploded?ref=github"><img src="https://relay.dreamcavy.com/media/skills/28ba1bc65816ead0c9df6ba99d35d361bfb07471ef7541f2c0d1bf12aced381a.webp" alt="装备爆炸图" width="100%"></a><br><b><a href="https://relay.dreamcavy.com/zh/skills/image-field-kit-exploded?ref=github">装备爆炸图</a></b><br><sub>四张爆炸图技术海报，零件标注和引线都能编辑。</sub><br><sub><a href="https://relay.dreamcavy.com/zh/skills/image-field-kit-exploded?ref=github">看演示</a> · <a href="skills/image-field-kit-exploded"><code>image-field-kit-exploded</code></a></sub></td>
<td width="33%" valign="top"><a href="https://relay.dreamcavy.com/zh/skills/image-blue-hour-boards?ref=github"><img src="https://relay.dreamcavy.com/media/skills/4321f5a94281da2ca6b9fee03985edff9377275919fadb17a987597d58bcb41c.webp" alt="蓝调时刻分镜板" width="100%"></a><br><b><a href="https://relay.dreamcavy.com/zh/skills/image-blue-hour-boards?ref=github">蓝调时刻分镜板</a></b><br><sub>四张电影感 2x2 分镜，镜头备注和色卡都能编辑。</sub><br><sub><a href="https://relay.dreamcavy.com/zh/skills/image-blue-hour-boards?ref=github">看演示</a> · <a href="skills/image-blue-hour-boards"><code>image-blue-hour-boards</code></a></sub></td>
</tr>
</table>


## 更多 Skill

这 18 个是免费的。**[relay.dreamcavy.com](https://relay.dreamcavy.com/zh?ref=github)** 上的完整库有 400 多个 Skill，涵盖短片、网站、幻灯片和图片，每个都带演示视频和全部展示素材。

哪一步卡住了？[提一个 issue](https://github.com/fengdejiyihi/free-claude-skills/issues)，说明是哪个 Skill、你让它做什么。

## 许可

每个 Skill 文件夹里都有自己的许可说明（LICENSE 或 NOTICE 文件）。
