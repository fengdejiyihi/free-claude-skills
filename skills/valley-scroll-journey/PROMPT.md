# Build prompt: Valley Scroll Journey

Paste this into any coding agent to rebuild the page from scratch. Measured from the shipped example (Vael Ridge, a fictional mountain lodge). Use fictional brands only.

**Goal.** A travel hero that is one continuous camera move through a day at one place. Each scroll step is a chapter (dawn, noon, dusk, night) shown as a full-bleed photograph of the same valley. Moving on pushes the camera into the current photo, rolls a band of mist up the frame and settles on the next time of day, while the headline changes with it. It should feel like a film title sequence that the visitor drives.

**Plates.** Four chapters × two crops: a 16:9 desktop plate (darker, calm left 45 % for the headline, subject in the right half, horizon in the upper third) and a 2:3 phone plate (subject in the top 55 %, calm darker bottom 40 %). All eight show the same place, lodge and photographic style. The example plates were generated with an image model from `assets/image-prompts.json`; real photos work the same way. Ship them as WebP (desktop ≤ 2400 px wide, phone ≤ 1200 px, quality 82) inlined as data URIs.

**Stack.** Single HTML file, three.js 0.169.0 bundled inline (one full-screen quad + ShaderMaterial, orthographic camera, no tone mapping, plates shown as authored), fonts inlined: Cormorant Garamond 500 + italic (display), Manrope 400/500/600 (UI), DM Mono (labels).

**Shader.** Cover-fit each plate to the screen, keeping a per-chapter focus column centred on narrow screens (desktop 0.60–0.66, phone 0.60–0.62). Leaving plate: zoom × (1 + 0.30 · inCubic(k)) with an 8-tap radial blur toward the window centre up to 0.06. Arriving plate: zoom × (1 + 0.20 · (1 − outCubic(k))), blur 0.05 easing out. Mix mask: fBm noise (5 octaves, uv × (3.2, 2.4), drifting 0.05/s) × 0.58 + uv.y × 0.42, smoothstep ±0.16 around k × 1.36 − 0.18, so the new plate appears from the valley floor up through soft mist; the wipe edge is tinted with the chapter's mist colour at 0.55 × sin(πk). Always on: resting zoom 1.03 breathing ±0.012 (sin 0.23 t), low valley mist (fBm drifting 0.018/s, band from the bottom to 72 % height, up to 0.55 × chapter mist), star twinkle on night plates (pixels brighter than their four neighbours by 0.05–0.18 in the top half flicker on their own clocks, ±60 %), film grain 0.035, vignette 0.35, pointer pan ±5 % / ±3 % of the visible window.

**Chapters.** Each chapter sets name, time, temperature, elevation, two title lines (one italic accent phrase), one body sentence, its two plates and focus columns, mist amount (dawn 0.45, noon 0.06, dusk 0.30, night 0.12), mist colour and star twinkle (night 1). Between chapters mist, colour, stars and the elevation readout are interpolated.

**Layout (1440x810).** Nav: serif wordmark with a line-art peak mark, 4 links, glass "Book a stay" pill. Bottom-left hero (52 vw): mono kicker "01 / 04 — DAWN · 05:40" in the accent colour, H1 two lines at 7.2 vw, line-height 0.9, body, solid CTA + underlined text CTA. Right edge, vertically centred: chapter index with a 1 px rail that fills with progress, on a 20 % right-side scrim with a soft text shadow. Bottom-right: readout (elevation, temperature, clock). Bottom centre: "Scroll" hint with a growing line, gone after the first move. Scrims: top 45 %, bottom 62 %, left 42 %, right 50 %, plus a soft vignette. Under 760 px: text stacks at the bottom over the phone plate, index becomes a row of numbers.

**Motion.** Intro: black veil fades over 1.1 s while the first plate settles from zoom +10 % over 2.4 s (outCubic); headline lines rise from masks (0.9 s outCubic, 120 ms stagger), body and CTAs follow. Chapter change 1.1 s, inOutQuart: old lines lift out of their masks in the first 38 %, new lines rise from 42 %, body crossfades.

**Input.** Wheel (one chapter per gesture, 40 px threshold), ↑/↓/PageUp/PageDown/Space, vertical swipe, click on the index. Snap, never free-scroll, so every frame is composed.

**Fallbacks.** Reduced motion: chapters cut, no push, mist, twinkle or drift. No WebGL: the first desktop plate as a CSS cover background behind the same text and index.

**Capture.** `window.__seek(t)` renders any time exactly (fixed 1/120 s steps); `?capture=1` plays the chapters at 1.45 s, 3.05 s and 4.65 s for the 7-second 1440x810 60 fps preview.

**Acceptance at 1440x810 and 390x844.** Each chapter frame reads as a composed photograph with the headline on its calm side; the mist wipe never shows a hard edge; night stars twinkle; no text leaves the screen; a full journey takes four gestures.
