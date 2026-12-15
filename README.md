<h1 align="center">Free Claude Skills</h1>

<p align="center"><b>18 free Agent Skills that hand you finished work: short films, websites, slide decks and image sets.</b></p>
<p align="center">18 个免费 Agent Skill，直接做出成品：短片、网站、幻灯片和成套图片。 <a href="README.zh-CN.md">简体中文说明</a></p>

<p align="center">
  <a href="https://relay.dreamcavy.com/en/skills/motion-film-ocean-doc-opener?ref=github"><img src="https://relay.dreamcavy.com/media/skills/aa183240eb6bce076cfa4f3e6e26d3ca19b7e2d5e2d3b65309d52d34d371f3e2.webp" width="32%" alt="motion-film-ocean-doc-opener"></a>
  <a href="https://relay.dreamcavy.com/en/skills/valley-scroll-journey?ref=github"><img src="https://relay.dreamcavy.com/media/skills/910af6bc8ab241eb9252747b13c6d5b4a8cf268fea3c7608b75b6c9569c45dc3.webp" width="32%" alt="valley-scroll-journey"></a>
  <a href="https://relay.dreamcavy.com/en/skills/deck-kids-lesson?ref=github"><img src="https://relay.dreamcavy.com/media/skills/e7d1f5d6b9dc2ea65889a9c2d09a7fc1585ef706c86d1232ca22bdfeba5a8abc.webp" width="32%" alt="deck-kids-lesson"></a>
</p>

<p align="center">These 18 are free. The full library of 400+ Skills is at <a href="https://relay.dreamcavy.com/en?ref=github">relay.dreamcavy.com</a>, 50% off until Dec 26.</p>

<p align="center">
  <a href="https://relay.dreamcavy.com/en?ref=github"><img src="https://img.shields.io/badge/See_every_demo-relay.dreamcavy.com-111?style=for-the-badge" alt="See every demo"></a>
  <a href="https://relay.dreamcavy.com/zh?ref=github"><img src="https://img.shields.io/badge/%E4%B8%AD%E6%96%87%E7%AB%99-%E7%9C%8B%E6%BC%94%E7%A4%BA-111?style=for-the-badge" alt="中文站"></a>
  <a href="https://github.com/fengdejiyihi/free-claude-skills/stargazers"><img src="https://img.shields.io/github/stars/fengdejiyihi/free-claude-skills?style=for-the-badge" alt="GitHub stars"></a>
</p>

> [!NOTE]
> Made for Claude Code, and each folder is a plain `SKILL.md` that Codex, Cursor and other agents can read too. Films, sites and decks build real files on your machine, so a run takes a few minutes and uses a fair number of tokens.

## New

- **2026-12-15**: first release, 18 free Skills: 6 websites, 6 short films, 3 slide decks and 3 image sets. See [the Skills](#the-skills).

## How it works

1. **Pick a Skill** from [the list below](#the-skills).
2. **Watch its demo** so you know what the finished piece looks like.
3. **Ask your agent** for your own version, in plain words:

```
Use motion-film-travel-diary to make an intro for my Lisbon trip vlog, 5 days, 3 cities.
```

> Use valley-scroll-journey to build a scroll hero for my mountain cabin rental, from sunrise to night.

> Use deck-kids-lesson to make a 10-slide lesson on how bees make honey, for 8 year olds.

## Install

**Claude Code (recommended, all 18 at once):**

```
/plugin marketplace add fengdejiyihi/free-claude-skills
/plugin install free-creative-skills@dreamcavy-skills
```

**Codex, Cursor and other agents (all 18):**

```
npx skills add fengdejiyihi/free-claude-skills
```

**One Skill, any agent:** paste this sentence into your agent, with the Skill's name in place of `<slug>`:

```
Read relay.dreamcavy.com/skills/<slug> and follow the instructions to install the skill.
```

**By hand:** clone this repo and copy a folder from `skills/` into your agent's skills folder (for Claude Code, `~/.claude/skills/`).

```
git clone https://github.com/fengdejiyihi/free-claude-skills.git
```

### Update or remove

```
/plugin marketplace update dreamcavy-skills
/plugin uninstall free-creative-skills@dreamcavy-skills
```

## Before you start

- **Tools:** Node.js 18+ and Python 3.9+. The short films also need FFmpeg, and some need Node 22.19+; the Skill tells you which.
- **Checks and exports:** a local Chrome with Playwright, used to screenshot pages, render frames and export PowerPoint or PDF.
- **Showcase assets:** to rebuild a demo exactly as shown, the Skill first downloads its pictures with `python3 scripts/fetch_assets.py`.
- **Time and tokens:** a film or a full site takes a few minutes per run. Start with a short brief and add detail once you like the first cut.

## The Skills

[Websites](#websites) · [Short films](#short-films) · [Slide decks](#slide-decks) · [Image sets](#image-sets)

### Websites

Interactive pages you can open offline: hotel, product and portfolio heroes, plus a living anime character.

<table>
<tr>
<td width="33%" valign="top"><a href="https://relay.dreamcavy.com/en/skills/arch-reveal-hotel-hero?ref=github"><img src="https://relay.dreamcavy.com/media/skills/85d70775818d9fbd6577c136e38b00272b25a5eadfa8c79eb1c1e89a53ded009.webp" alt="Arch Reveal Hotel Hero" width="100%"></a><br><b><a href="https://relay.dreamcavy.com/en/skills/arch-reveal-hotel-hero?ref=github">Arch Reveal Hotel Hero</a></b><br><sub>An offline hotel homepage hero where four rooms are revealed through a gold-edged arch.</sub><br><sub><a href="https://relay.dreamcavy.com/en/skills/arch-reveal-hotel-hero?ref=github">Watch the demo</a> · <a href="skills/arch-reveal-hotel-hero"><code>arch-reveal-hotel-hero</code></a></sub></td>
<td width="33%" valign="top"><a href="https://relay.dreamcavy.com/en/skills/exploded-earbuds-hero?ref=github"><img src="https://relay.dreamcavy.com/media/skills/fe59f201e590683b91e04544deb8636fca18bd369f247c4900c38b6f3ceca03f.webp" alt="Exploded Earbuds Hero" width="100%"></a><br><b><a href="https://relay.dreamcavy.com/en/skills/exploded-earbuds-hero?ref=github">Exploded Earbuds Hero</a></b><br><sub>An interactive page where visitors drag an earbud apart into seven labeled parts and put it back.</sub><br><sub><a href="https://relay.dreamcavy.com/en/skills/exploded-earbuds-hero?ref=github">Watch the demo</a> · <a href="skills/exploded-earbuds-hero"><code>exploded-earbuds-hero</code></a></sub></td>
<td width="33%" valign="top"><a href="https://relay.dreamcavy.com/en/skills/prism-scent-hero?ref=github"><img src="https://relay.dreamcavy.com/media/skills/2e170e52eae2518e9de2920d4c251318f6adf2b41683655791c528f7c02ec80d.webp" alt="Prism Scent Hero" width="100%"></a><br><b><a href="https://relay.dreamcavy.com/en/skills/prism-scent-hero?ref=github">Prism Scent Hero</a></b><br><sub>Drag a crystal perfume bottle to sweep a light spectrum across the wall, with three scents to pick.</sub><br><sub><a href="https://relay.dreamcavy.com/en/skills/prism-scent-hero?ref=github">Watch the demo</a> · <a href="skills/prism-scent-hero"><code>prism-scent-hero</code></a></sub></td>
</tr>
<tr>
<td width="33%" valign="top"><a href="https://relay.dreamcavy.com/en/skills/web-cobalt-designer?ref=github"><img src="https://relay.dreamcavy.com/media/skills/113465ae61fe08fcceb343e0294e1959d4f022eea3dc952ec6e7b971a8efdccd.webp" alt="Cobalt Freelance Designer Site" width="100%"></a><br><b><a href="https://relay.dreamcavy.com/en/skills/web-cobalt-designer?ref=github">Cobalt Freelance Designer Site</a></b><br><sub>A freelance designer site with services, a filterable work grid, process, testimonials and contact.</sub><br><sub><a href="https://relay.dreamcavy.com/en/skills/web-cobalt-designer?ref=github">Watch the demo</a> · <a href="skills/web-cobalt-designer"><code>web-cobalt-designer</code></a></sub></td>
<td width="33%" valign="top"><a href="https://relay.dreamcavy.com/en/skills/web-anime-character-stage?ref=github"><img src="https://relay.dreamcavy.com/media/skills/1720d337497f74fab32c68bd05064ffdb2c3b00bbee7764951acdeff6fe5e550.webp" alt="Interactive Anime Character Stage" width="100%"></a><br><b><a href="https://relay.dreamcavy.com/en/skills/web-anime-character-stage?ref=github">Interactive Anime Character Stage</a></b><br><sub>An original anime character who breathes, blinks, follows the cursor and talks in speech bubbles.</sub><br><sub><a href="https://relay.dreamcavy.com/en/skills/web-anime-character-stage?ref=github">Watch the demo</a> · <a href="skills/web-anime-character-stage"><code>web-anime-character-stage</code></a></sub></td>
<td width="33%" valign="top"><a href="https://relay.dreamcavy.com/en/skills/valley-scroll-journey?ref=github"><img src="https://relay.dreamcavy.com/media/skills/910af6bc8ab241eb9252747b13c6d5b4a8cf268fea3c7608b75b6c9569c45dc3.webp" alt="Valley Scroll Journey" width="100%"></a><br><b><a href="https://relay.dreamcavy.com/en/skills/valley-scroll-journey?ref=github">Valley Scroll Journey</a></b><br><sub>A scroll-driven hero that moves one valley from dawn to night as you scroll.</sub><br><sub><a href="https://relay.dreamcavy.com/en/skills/valley-scroll-journey?ref=github">Watch the demo</a> · <a href="skills/valley-scroll-journey"><code>valley-scroll-journey</code></a></sub></td>
</tr>
</table>

### Short films

16 to 35 second films rendered to MP4 from an HTML timeline: music, recaps, launches, science and nature.

<table>
<tr>
<td width="33%" valign="top"><a href="https://relay.dreamcavy.com/en/skills/motion-film-oscilloscope-music?ref=github"><img src="https://relay.dreamcavy.com/media/skills/db93b1c9a660885ee58c3392dac439d7d78c89ba4a0d3baef8f2c7470f7050f8.webp" alt="Oscilloscope Music Film" width="100%"></a><br><b><a href="https://relay.dreamcavy.com/en/skills/motion-film-oscilloscope-music?ref=github">Oscilloscope Music Film</a></b><br><sub>A 35-second music teaser where a green oscilloscope beam draws in time with the track.</sub><br><sub><a href="https://relay.dreamcavy.com/en/skills/motion-film-oscilloscope-music?ref=github">Watch the demo</a> · <a href="skills/motion-film-oscilloscope-music"><code>motion-film-oscilloscope-music</code></a></sub></td>
<td width="33%" valign="top"><a href="https://relay.dreamcavy.com/en/skills/motion-film-year-in-review?ref=github"><img src="https://relay.dreamcavy.com/media/skills/f848c0d33ccb0a034752ab3fa06a7c65dcfb0cc4071bb67a9020fe04b629a32d.webp" alt="Confetti Year in Review" width="100%"></a><br><b><a href="https://relay.dreamcavy.com/en/skills/motion-film-year-in-review?ref=github">Confetti Year in Review</a></b><br><sub>An 18-second year recap with count-up numbers, a 12-month timeline and thank-you cards.</sub><br><sub><a href="https://relay.dreamcavy.com/en/skills/motion-film-year-in-review?ref=github">Watch the demo</a> · <a href="skills/motion-film-year-in-review"><code>motion-film-year-in-review</code></a></sub></td>
<td width="33%" valign="top"><a href="https://relay.dreamcavy.com/en/skills/motion-film-travel-diary?ref=github"><img src="https://relay.dreamcavy.com/media/skills/c3b7cab53586dba9514079071d4d1c61a07034151df7e0176fe84ea00b9c7d33.webp" alt="Travel Diary Intro" width="100%"></a><br><b><a href="https://relay.dreamcavy.com/en/skills/motion-film-travel-diary?ref=github">Travel Diary Intro</a></b><br><sub>An 18-second scrapbook travel vlog intro with a flight route, departure board and postcards.</sub><br><sub><a href="https://relay.dreamcavy.com/en/skills/motion-film-travel-diary?ref=github">Watch the demo</a> · <a href="skills/motion-film-travel-diary"><code>motion-film-travel-diary</code></a></sub></td>
</tr>
<tr>
<td width="33%" valign="top"><a href="https://relay.dreamcavy.com/en/skills/motion-film-plush-mascot-launch?ref=github"><img src="https://relay.dreamcavy.com/media/skills/4a0fa1df333547818c0efe8ca0052c102de931ca43e793de5849ca3c35cf54eb.webp" alt="Plush Mascot Launch Film" width="100%"></a><br><b><a href="https://relay.dreamcavy.com/en/skills/motion-film-plush-mascot-launch?ref=github">Plush Mascot Launch Film</a></b><br><sub>A 16-second launch video where three plush mascots present your product's benefits.</sub><br><sub><a href="https://relay.dreamcavy.com/en/skills/motion-film-plush-mascot-launch?ref=github">Watch the demo</a> · <a href="skills/motion-film-plush-mascot-launch"><code>motion-film-plush-mascot-launch</code></a></sub></td>
<td width="33%" valign="top"><a href="https://relay.dreamcavy.com/en/skills/motion-film-planets-science-explainer?ref=github"><img src="https://relay.dreamcavy.com/media/skills/8e7794040eed651ddc721019c2b9b78c941736eecc2f5ef11d41a6764d26ef24.webp" alt="Planets Science Explainer" width="100%"></a><br><b><a href="https://relay.dreamcavy.com/en/skills/motion-film-planets-science-explainer?ref=github">Planets Science Explainer</a></b><br><sub>A 17-second kids' science video comparing the Sun, Earth and the eight planets to scale.</sub><br><sub><a href="https://relay.dreamcavy.com/en/skills/motion-film-planets-science-explainer?ref=github">Watch the demo</a> · <a href="skills/motion-film-planets-science-explainer"><code>motion-film-planets-science-explainer</code></a></sub></td>
<td width="33%" valign="top"><a href="https://relay.dreamcavy.com/en/skills/motion-film-ocean-doc-opener?ref=github"><img src="https://relay.dreamcavy.com/media/skills/aa183240eb6bce076cfa4f3e6e26d3ca19b7e2d5e2d3b65309d52d34d371f3e2.webp" alt="Ocean Documentary Series Opener" width="100%"></a><br><b><a href="https://relay.dreamcavy.com/en/skills/motion-film-ocean-doc-opener?ref=github">Ocean Documentary Series Opener</a></b><br><sub>A 17-second nature-doc opener sinking past kelp, coral and a humpback whale.</sub><br><sub><a href="https://relay.dreamcavy.com/en/skills/motion-film-ocean-doc-opener?ref=github">Watch the demo</a> · <a href="skills/motion-film-ocean-doc-opener"><code>motion-film-ocean-doc-opener</code></a></sub></td>
</tr>
</table>

### Slide decks

Browser decks you can edit in place, with export to PowerPoint or PDF.

<table>
<tr>
<td width="33%" valign="top"><a href="https://relay.dreamcavy.com/en/skills/deck-marker-sketchnote?ref=github"><img src="https://relay.dreamcavy.com/media/skills/d354b59e4e366bd7fca261a642481b5794fabd82872d65e36007703896bd2d68.webp" alt="Marker Sketchnote Deck" width="100%"></a><br><b><a href="https://relay.dreamcavy.com/en/skills/deck-marker-sketchnote?ref=github">Marker Sketchnote Deck</a></b><br><sub>A 10-slide hand-drawn team retro deck, editable in the browser, exports to PowerPoint or PDF.</sub><br><sub><a href="https://relay.dreamcavy.com/en/skills/deck-marker-sketchnote?ref=github">Watch the demo</a> · <a href="skills/deck-marker-sketchnote"><code>deck-marker-sketchnote</code></a></sub></td>
<td width="33%" valign="top"><a href="https://relay.dreamcavy.com/en/skills/deck-kids-lesson?ref=github"><img src="https://relay.dreamcavy.com/media/skills/e7d1f5d6b9dc2ea65889a9c2d09a7fc1585ef706c86d1232ca22bdfeba5a8abc.webp" alt="Kids Illustrated Lesson Deck" width="100%"></a><br><b><a href="https://relay.dreamcavy.com/en/skills/deck-kids-lesson?ref=github">Kids Illustrated Lesson Deck</a></b><br><sub>An 11-slide illustrated lesson for ages 7 to 10 following a water drop from puddle to cloud.</sub><br><sub><a href="https://relay.dreamcavy.com/en/skills/deck-kids-lesson?ref=github">Watch the demo</a> · <a href="skills/deck-kids-lesson"><code>deck-kids-lesson</code></a></sub></td>
<td width="33%" valign="top"><a href="https://relay.dreamcavy.com/en/skills/deck-story-report?ref=github"><img src="https://relay.dreamcavy.com/media/skills/c49c6a5ba2de71727c7edb8467085b318bbd2521f45b6d0e0866928c3a91a7cb.webp" alt="Narrated Story Report Deck" width="100%"></a><br><b><a href="https://relay.dreamcavy.com/en/skills/deck-story-report?ref=github">Narrated Story Report Deck</a></b><br><sub>A 10-slide company story report with photo fact cards and an optional autoplay mode.</sub><br><sub><a href="https://relay.dreamcavy.com/en/skills/deck-story-report?ref=github">Watch the demo</a> · <a href="skills/deck-story-report"><code>deck-story-report</code></a></sub></td>
</tr>
</table>

### Image sets

Sets of four posters, thumbnails or storyboards with text you can still edit.

<table>
<tr>
<td width="33%" valign="top"><a href="https://relay.dreamcavy.com/en/skills/image-video-thumbnail-bold?ref=github"><img src="https://relay.dreamcavy.com/media/skills/3593ecace9ff310d4ef8b7b2dd313e414733772ceb14f5588ac656f9e18f9c92.webp" alt="Bold Video Thumbnail Kit" width="100%"></a><br><b><a href="https://relay.dreamcavy.com/en/skills/image-video-thumbnail-bold?ref=github">Bold Video Thumbnail Kit</a></b><br><sub>YouTube-style thumbnails with bold outlined headlines, a host and callouts, in four looks.</sub><br><sub><a href="https://relay.dreamcavy.com/en/skills/image-video-thumbnail-bold?ref=github">Watch the demo</a> · <a href="skills/image-video-thumbnail-bold"><code>image-video-thumbnail-bold</code></a></sub></td>
<td width="33%" valign="top"><a href="https://relay.dreamcavy.com/en/skills/image-field-kit-exploded?ref=github"><img src="https://relay.dreamcavy.com/media/skills/28ba1bc65816ead0c9df6ba99d35d361bfb07471ef7541f2c0d1bf12aced381a.webp" alt="Field Kit Exploded" width="100%"></a><br><b><a href="https://relay.dreamcavy.com/en/skills/image-field-kit-exploded?ref=github">Field Kit Exploded</a></b><br><sub>Four exploded-view technical posters with editable part labels and leader lines.</sub><br><sub><a href="https://relay.dreamcavy.com/en/skills/image-field-kit-exploded?ref=github">Watch the demo</a> · <a href="skills/image-field-kit-exploded"><code>image-field-kit-exploded</code></a></sub></td>
<td width="33%" valign="top"><a href="https://relay.dreamcavy.com/en/skills/image-blue-hour-boards?ref=github"><img src="https://relay.dreamcavy.com/media/skills/4321f5a94281da2ca6b9fee03985edff9377275919fadb17a987597d58bcb41c.webp" alt="Blue Hour Boards" width="100%"></a><br><b><a href="https://relay.dreamcavy.com/en/skills/image-blue-hour-boards?ref=github">Blue Hour Boards</a></b><br><sub>Four cinematic 2x2 storyboards with editable shot notes and color swatches.</sub><br><sub><a href="https://relay.dreamcavy.com/en/skills/image-blue-hour-boards?ref=github">Watch the demo</a> · <a href="skills/image-blue-hour-boards"><code>image-blue-hour-boards</code></a></sub></td>
</tr>
</table>


## More Skills

These 18 are free. The full library at **[relay.dreamcavy.com](https://relay.dreamcavy.com/en?ref=github)** has 400+ Skills for films, sites, decks and images, each with a demo video and all its showcase assets.

Stuck on a step? [Open an issue](https://github.com/fengdejiyihi/free-claude-skills/issues) and tell us which Skill and what you asked for.

## License

Each Skill folder carries its own license notes in a LICENSE or NOTICE file.
