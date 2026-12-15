# Casa Aurelia · Arch Reveal Hotel Hero

Build a single responsive screen for an imaginary Mediterranean inn on Cala Orea. The visitor crosses a threshold with every change of room. Keep Arrival, The Suites, Courtyard Pool and Evening Bar in that order. Let the photographs carry the story. No introductory splash, carousel cards or page scroll.

## Art direction and rendering
Use the eight locally supplied architectural photographs, one landscape and one portrait per room. Follow assets/image-prompts.json for replacements. Keep lime plaster, warm terracotta, olive leaves, linen and low afternoon light consistent through to dusk. Reserve the left 40% of wide frames and the bottom 40% of portraits for text. Use an edge scrim for legibility and keep the view through the middle luminous.

Bundle three.js 0.169.0 via esbuild 0.24 into one offline HTML document. Inline the JSON, WebPs and Latin WOFF2 fonts (Instrument Serif regular and italic, Inter 400, DM Mono 400). Render a 2 × 2 plane with an unlit ShaderMaterial and an orthographic camera at z = 1, bounds ±1, near 0 and far 2. Sample both images in display colour space with aspect-cover UVs. Select the portrait camera and images at aspect ratio ≤ 0.85. Add a slow shaft of sunlight, drifting dust and a small animated refraction patch restricted to the pool.

## Composition
At 1440 × 810 use 5% horizontal margins. Draw an original sunrise in a vaulted doorway beside the serif wordmark. Opposite it place quiet chapter links and a two-stroke menu. Set the copy at 50% height on the left, with a tracked mono time and bay name above, a large serif room name (italic final word on two-word titles) and a short sans-serif sensory detail below. Set the headline at up to 10vw and shrink to fit. Put a numbered 01–04 rail in the lower left, a scroll cue in the middle and a light reservation pill with an arrow at lower right. On 390 × 844 hide the links and scroll cue, use 6% gutters and anchor the copy above the footer. Retain the menu, index and reservation action.

## One motion
Open a true semicircular Roman arch with straight jambs from the centre. Trace its edge with a fine 2 px champagne line. Take 1200 ms per passage. Grow to a human-scale doorway before accelerating out to cover both top corners. Push the departing image forward, bring the arriving one from 1.08× to 1× and continue a quiet push during the hold. Sink the old letters, then lift the new ones through a clipped opening, starting on the right at 625 ms, staggered by 18 ms with a 340 ms cubic ease-out. Use a spring (stiffness 180, damping 26, mass 1) for the index marker only. Keep all timing, colours, camera settings and copy in the example JSON.

## Operation and acceptance
Support wheel, numbered clicks, chapter links, arrow keys and swipes. The menu gives direct access to any room. The reservation action opens a local stay planner. Do not send any data. Reduced motion switches instantly and removes drift. Without WebGL2 keep the stills, copy and controls usable.

Use fixed 1/120 s updates. With ?capture=1 disable CSS transitions, set window.__ready after decode and font load, and expose reversible window.__seek(seconds). Start fully composed. Trigger the three passages at 1400, 3000 and 4600 ms via capture_script and hold on the bar through 7000 ms. Check 1440 × 810 and 390 × 844 for complete titles, visible controls, gold edges without seams and zero external requests. Record 420 frames at 60 fps.

## Production settings

- Use a 120 Hz clock. Start the idle zoom at unity and add 0.055 × (1 − exp(−age / 8500 ms)). During the passage add another 0.043 × progress to the outgoing shot. Interpolate the incoming zoom with smoothstep. The light shaft completes a sine cycle in 13 seconds.
- Let r grow with smoothstep from zero to min(22.5% of height, 32% of width) over the first 36% of a passage. From 36% to 96% use a second smoothstep to 51% of the viewport diagonal plus 4 px. The crown is 1.55r above centre, the spring line 0.55r above and the sill 1.55r below. Give the edge a soft outer glow. Displace the water sample vertically by at most 0.00175 of image height, tapering to zero at the configured ellipse boundary.
- Sink old type over 260 ms. Use the same arch path to clip the rising heading. Split long two-word titles above 12 characters over two lines on desktop, size min(8.45vw, 14vh). At 390 × 844 size to min(20vw, 12vh), limited by available width, with copy ending 18% above the bottom. Fire a swipe beyond 38 px and separate wheel gestures with 200 ms of quiet. Queue only the latest requested destination while the arch is open.
