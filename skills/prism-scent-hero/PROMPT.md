# Prism Scent Hero • Maison Verre

Build a single screen for a fictional perfume house. Let a shaft of white light strike one crystal flacon from the upper left. A fan of spectral light leaves the glass, tracking the cut as the visitor turns it. Selecting a scent turns the bottle halfway around. New colour climbs through the perfume, rocks the meniscus and spills across the wall.

## Delivery
Bundle three.js 0.169.0 with esbuild 0.24 into one offline HTML page. Inline the example JSON and Latin WOFF2 files for Instrument Serif regular and italic, Inter 500 and DM Mono 400. Use only procedural geometry, canvas lettering and shader light. Keep all customer text, scent colours, camera settings and cue times in the JSON.

## Studio and glass
- At 1440×810 use a 30° perspective camera at (0, 0.68, 9), looking at the origin, with the optical centre at 56% across and 50% down. At 390×844 use 34° at (0, 0.75, 15.2), centred at 50%, 27.5%. Fit intermediate aspect ratios without letting the glass touch type.
- Cut an elongated octagonal flask in rings with a broad front, clipped corners, a heavy clear foot, two shoulder bevels and a short neck. Body half-width 1.04 and half-depth 0.64. Use MeshPhysicalMaterial, transmission 0.98, IOR 1.5, thickness 0.34, dispersion 2.4 and roughness 0.045. Reflect tall studio cards. Fit a fluted dark metal stopper over a champagne collar. Print the house name and scent directly on opposite faces.
- Inside the shell draw a second, inset cut mesh. A fragment shader shades the facets, the rising dye front and a fine moving liquid edge. Anchor contact shadows and pools of focused light to the foot.
- Shade a full-screen wall plane with ivory paper tones, a white shaft and a soft spectral wedge. Steer the wedge with yaw, bloom out its centre on the half-turn, and send the new wall colour out from the glass. Keep type legible through the sweep.

## Page
Desktop inset 5%. Set the scent in two lines of Instrument Serif at min(9vw,15vh), the second italic. Below, align three mono note labels to Inter values. Put a Discover pill beside the size and price. Place a numbered scent selector vertically at right and rotation guidance along the foot. At widths up to 760 px or ratios up to 6:5 use a top stage, horizontal selector, then a single-line title, notes and price below. Discover opens a keyboard-dismissible scent story.

## Choreography
- 0–600 ms, light the already visible bottle and grow the fan. Idle yaw amplitude 0.23 radians, angular frequency 1.35 rad/s.
- Switch over 1500 ms. Rotate by π with smoothstep over the first 90%. Lift dye from the base over 8–83%, crest the wall sweep halfway and swap the printed name edge-on at 45%. Keep a slight damped ripple after the turn.
- Pointer drift and horizontal drag feed a spring with stiffness 120 and damping 18 at a fixed 1/120 s step. Click or tap a number, use previous/next or press left/right. Queue the latest selection on rapid input. Reduced motion skips intro, idle and animated switches. With WebGL2 unavailable retain the selector, story and colour changes.
- Expose window.__ready after fonts and initial draw. With ?capture=1 disable transitions, replay capture_script on window.__seek(seconds), including backward seeks. Select Iris Pâle at 1.50 s and Vétiver Clair at 4.00 s. End in a near-frontal pose.

## Acceptance
At 1440×810 and 390×844 check all three names, price and notes for clipping. Require 4.5:1 text contrast against the configured backgrounds, zero remote requests and no blank first frame. Render 420 frames at 60 fps over seven seconds. Inspect the turns and the phone composition separately.
