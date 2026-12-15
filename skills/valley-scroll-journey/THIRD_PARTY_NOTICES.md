# Third-party notices

This skill's own code (src/, scripts/) is MIT licensed (see LICENSE). The built page bundles:

| Component | License | Where | Used for |
|---|---|---|---|
| three.js 0.169.0 | MIT | npm `three`, bundled into the HTML by esbuild | 3D rendering |
| Cormorant Garamond | SIL OFL 1.1 | assets/fonts, inlined into the built HTML | headline and wordmark |
| Manrope | SIL OFL 1.1 | assets/fonts, inlined into the built HTML | UI text |
| DM Mono | SIL OFL 1.1 | assets/fonts, inlined into the built HTML | labels and readout |

Build tools (not shipped in the page): esbuild (MIT), Python 3. Optional preview tools: WebKitGTK (LGPL), Xvfb (MIT/X11), FFmpeg (LGPL/GPL, your install).
The 8 landscape plates in assets/images/ are original AI images made with Codex's built-in image tool from assets/image-prompts.json for this skill, and ship under the skill's MIT licence. They show a fictional place and lodge; no stock photos, real landmarks or third-party design assets are used. The example brand is fictional.
