---
name: motion-film-oscilloscope-music
description: Direct and score a 35-second oscilloscope film for a single release, a conference opener or a visual math lesson. Draw a moving green XY trace on curved glass, synchronize its transformations to an original electronic score and deliver stereo H.264 video.
---

# Direct an oscilloscope music film

## Give the beam a task

Decide what the listener should recognize just before the music stops.
Find two shapes inside that subject. A loop can become the rim of a wheel,
a pitched roof can come from two edges of a prism. Sketch the connection first.
Reserve the clearest silhouette for the last phrase before the collapse.
Choose a short name that reads even with the sound off.

## Make the glass convincing

- Keep the field almost black with a faint green pool off center. Curve the
  divisions and the beam through the same radial warp. Leave the axes still.
- Use dotted major divisions and five small intervals along each central axis.
  Keep the glass visible when only a single hot point remains.
- Draw in screen pixels. Aim for a three-pixel core at 1080p. The hottest
  crossings approach white. Halve the exposure on long, fast strokes.
- Keep a moving point on the curve and redraw fourteen earlier instants at
  75 Hz for every output frame. A seek to the same time must give the same light.
- Blur only the trace at several radii. Keep type and tick marks legible on
  a small screen. Check a compressed frame as well as the canvas.
- Use sparse IBM Plex Mono above and below a custom single-stroke title.
  Blank the return between strokes so no diagonal joins unrelated letters.

## Choreograph the transformation

1. Mark the phrase starts in the literal window.__CUES array in index.html.
   At 120 BPM a beat is 15 frames at 30 fps. Sketch a cue table with a shape,
   an instrument entrance and a point of maximum travel for each phrase.
2. Draw three proof frames with makeScope in drawing.js. Inspect a high-speed
   segment, the densest crossing and the smallest text at full size.
3. In orbit, give adjacent curves the same number of samples. Align their
   starting points and direction, then interpolate matching XY pairs.
   Retrace edges if necessary to visit every edge of a solid without a cut.
4. Turn a solid in three dimensions before projecting it. Let perspective
   change the lengths of its edges. Keep enough margin for the nearest vertex.
5. Split a detail off a moving arc by making its initial samples coincide
   with that arc. Stagger thin internal lines until the outline reads.
6. Collapse every coordinate into the same point over one beat. Leave the
   graticule on. Open the title out of that point on the return of the kick.
7. Give all three lines at least four seconds after the last letter arrives.
   The demo keeps the beam moving through five seconds of readable copy.

## Score the current

Write the acoustic parts in score.py and the electronic voices in electronics.py.
Start with a three-note bass cell. Let a vibraphone answer above the fundamental.
Introduce square harmonics and pizzicato at the first corner. Give the bloom
its own register with the acoustic celesta in celesta.py and a detuned pad.
Bring back the opening intervals an octave higher for the title.

Use a short contact click, a low transformer tone, a fine high whistle and
a moving band of hiss. Anticipate one change with a pickup and let another
ring across a shape change. Leave half a second of air before the last image.
Mute all returns after reverb for the two beats with the point alone.
Keep this arrangement instrumental. Check the encoded master near −14 LUFS
with true peak at or below −1 dBTP. Listen on headphones and a small speaker.

## Build and deliver

From the extracted Skill root, activate Python 3.12 and install the packages
with `python3 -m pip install -r tools/audio/requirements.txt`. Have Node 22+,
npm, Bash, curl, FFmpeg and FFprobe available. First use downloads free
recordings to SAMPLES_DIR or ~/skill-factory-videos/samples.

```bash
FILM_RENDERER=skia bash template/build.sh
```

This runs the GSAP composition on a CPU canvas. For the HyperFrames host,
use `bash template/build.sh` with compatible Chromium and HyperFrames 0.10.33.
Add PREVIEW=1 before either command for a 12 fps test with audio.

Check template/out/film.mp4 at 30 fps. Inspect morphs every 0.2 seconds,
especially the last edge of the cube and the first letter after silence.
Deliver that file with NOTICE and the credits in template/out/audio.json.

## Change the subject

Edit artist, title and date in index.html. Use uppercase A–Z and spaces for
the traced title, ideally 4–10 letters. Extend shapes in drawing.js for digits
or punctuation using a 200-unit cap height. Adjust labels for long side lines.
For a technology talk, unfold a cube into the outline of the featured device.
For a ratio lesson, set the sine multipliers in orbit to the two integers
and tune the answering voices in the same ratio. Replace the profile detail
paths and preserve their shared starting arc. Change the pitches in both
score files together. When retiming, update the cue array, phrase lengths,
envelopes and root duration, then rebuild to regenerate cues.json.

## Render the film

Work in a copy of template/. Keep its sibling tools/ folder. Read tools/audio/README.md.
Edit the visual timeline, literal cue array and score.py together. Verify every visible
line has a reading interval. Install the dependencies and run bash template/build.sh
from this package root. Review out/film.mp4 inside template/ with sound. Watch the
first and last frames and check speech timing. Include the generated sample credits
from template/out/audio.json when distributing the result. See NOTICE.

## Reproduce the demo exactly

The demo's narration ships in template/out/voice as FLAC, so running
bash template/build.sh on the unchanged template rebuilds the demo film without an API key.
Only new or edited voice lines call CosyVoice and need DASHSCOPE_API_KEY. The image prompts
that made every plate are in template/prompts; reuse them with your image tool to make new plates.

## Reproduce the showcase

When the user asks to reproduce the showcase as shipped: if `assets.json` exists, run Step 0 (`python3 scripts/fetch_assets.py`) first. Then build the bundled example exactly as it is, with no new text, images, timing or audio, and hand over the result.
In the complete offline package without a fetch script, Step 0 is already satisfied. Render the bundled composition with its bundled audio to MP4 via `bash template/build.sh`, using the commands in "Reproduce the demo exactly" above.

## 照原样做出展示效果

用户要求原样做出展示效果时：如果有 `assets.json`，先做 Step 0（运行 `python3 scripts/fetch_assets.py`）。然后完全按包里的示例做，不加新文字、图片、节奏或音频，直接交付成品。
离线完整包已备齐素材，无下载脚本时视为已完成 Step 0。运行 `bash template/build.sh`，将包内示例和随附音频渲染为 MP4，用上面「Reproduce the demo exactly」里的命令。
