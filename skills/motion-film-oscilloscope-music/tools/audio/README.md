# Scoring a film

Use Bash on macOS or Linux, Python 3.12, Node 22+, npm, curl, FFmpeg and
FFprobe with libx264, AAC, loudnorm, alimiter and ebur128. Run inside a
virtual environment. From the extracted package root run

```sh
python3 -m pip install -r tools/audio/requirements.txt
bash template/build.sh
```

The first render needs HyperFrames and a compatible Chromium. Use HyperFrames
0.10.33 to match this build. Set HYPERFRAMES_BROWSER_PATH if Chromium lives
outside its usual location. The template fetches GSAP 3.14.2 at render time.
The supplied script uses a machine-wide render lock. Run one build per project.
Review template/out/film.mp4 with sound.

## One clock

Keep the composition duration on the root and match its scene lengths. Use a
literal JSON array assigned to window.__CUES in index.html, terminated by a
semicolon. Assign unique IDs in time order. Seconds start at zero. For example

```js
window.__CUES = [
  {"id":"strike","t":0.2},
  {"id":"read","t":1,"type":"subtitle","text":"The tide turns.","end":4},
  {"id":"title","t":5,"type":"title","text":"High Tide","end":10}
];
```

Drive the GSAP timeline from these values. For each text cue, t is the first
fully legible frame and end is where the exit begins. Budget 1.5 seconds plus
one second per 15 Latin letters or 4.5 Chinese characters. Give a title at
least four seconds. Update text cues whenever the displayed copy changes.
The static check can only evaluate the declared intervals.

## Write score.py

This is trusted Python. Keep voice lines short. Leave room for attacks and
releases at the cut. In the template directory use

```python
import json
from pathlib import Path
doc = json.loads(Path(__file__).with_name('cues.json').read_text())
duration = doc['duration']
T = {c['id']: c['t'] for c in doc['cues']}
events = [
    (T['strike'], 'harp', 'D4', 1.4, .65, -.22, .85),
    dict(t=T['title'], inst='clarinet', pitch='A4', dur=2, vel=.52, attack=.08),
    (T['title'], 'snare', 'roll', .45, .36, .2, .18),
]
sfx = [dict(t=T['strike'], name='wood', gain=.14, pan=.2, dur=.18,
            brightness=.44, seed=7)]
voice = [dict(t=c['t'], end=c['end'], text=c['text'], voice='loongabby_v2', rate=.95)
         for c in doc['cues'] if c.get('type')=='subtitle']
reverb = dict(size=.38, mix=.14)
```

Tuple order is time, instrument, pitch or hit variant, duration, velocity
(0–1), pan (−1 to 1), optional linear gain. Use scientific pitch or MIDI,
with C4 = 60. Use dictionaries for attack and release in seconds. Set voice
to an empty list for instrumental work. To iterate on sound alone run

```sh
node tools/film/export_cues.mjs template
python3 tools/film/readcheck template
python3 tools/audio/mix.py template/score.py template/out
bash tools/audio/mux.sh template/out/video.mp4 template/out/mix.wav template/out/film.mp4
```

The three 48 kHz stereo float stems are music.wav (ducked), fx.wav and vo.wav.
The master mix.wav includes shared peak control and two-pass loudness
normalization. Measure the AAC after encoding. Target −14 ± 1 LUFS and
≤ −1 dBTP. Review the voice-to-bed RMS difference in out/audio.json.
Sparse music or very loud passages can trigger a bound on the voice level.
Listen again after every cut change. A blank score produces silence for layout
tests and fails the delivery loudness check.

CosyVoice v2 sends each new line to DashScope. Supply DASHSCOPE_API_KEY only
through the environment. Provider charges may apply. Never store a key in
the score or archive. To audition a JSON array of the same voice dictionaries
run `python3 tools/audio/voice.py lines.json takes --duration 12`.
The result includes individual WAVs and durations.json. Existing takes with
identical text, voice and speed are reused. A line must fit before its optional
end, the next line and the end of the film. Shorten the text or retime the cue
if the check fails. Avoid large changes in speaking rate.

## Audio API

From tools/audio, or with that folder on PYTHONPATH, use

```python
import sampler as S
import pluck
import sfx
S.seed(12)
tone = S.note('cellos', 'D3', 6, .6)
roll = S.hit('snare', 'roll', .55)
notes = S.chord('harp', ['D4', 'A4', 'E5'], 1.8, .6, strum=.07)
bed = S.room(S.render([(0, 'harp', 'A3', 2, .5, 0)], 4), .4, .14)
slide = pluck.pluck('guzheng', 'D4', 2, .65, glide=('E4', .45), vib=(5,.17,.6))
sfx.add(bed, slide, .4, .5, -.25)
sfx.add(bed, sfx.page(dur=.45, brightness=.7, seed=2), 2.1, .1, .1)
print(S.credits(['harp', 'snare', 'cellos']))
```

Notes, hits, chords, modeled strings and effects return mono arrays.
render and room return stereo arrays. add mutates a stereo buffer in place.
Sustained recordings use phase-matched crossfades. Percussive and plucked
sounds decay naturally. Round-robin takes alternate where available.
Modeled strings include guzheng, guqin, pipa, shamisen, banjo, harp, koto,
acoustic_guitar, nylon_guitar and upright_bass_pizz. Use bend=[(0,0),(.5,2)]
for a pitch curve in seconds and semitones, vib=(Hz,semitones,start) for
vibrato, or trem=12 for repeated plucks. S.note('harp', ...) uses recordings.
pluck.pluck('harp', ...) uses a physical model. To layer a modeled string
with a recorded part, add an event such as
`dict(t=1, inst='pluck:pipa', pitch='E4', dur=1.5, vel=.55, options=dict(trem=12))`.
Use type subtitle for spoken text. The reading check also emits subtitles_en.srt
from the declared intervals. Subtitles need a minimum of 1.8 seconds.

## Effects

Each function takes dur in seconds, brightness from 0 to 1, and an integer
seed. In score.py pass the same name and options to an sfx dictionary.
Use a new seed for repeated gestures. The default gain is .15.

- Transients include click, thump, wood (wood_knock), metal (metal_ting), glass and gong.
- Movement includes whoosh, paper, page, cloth, ink and brush.
- Devices include crackle (film), hum (crt or neon), typewriter, keyboard and shutter (camera_shutter).
- Atmospheres include rain, wind, city and room. Start quietly with gain .015–.035.

## Samples and credits

SAMPLES_DIR defaults to ~/skill-factory-videos/samples. On first use a
library is downloaded from the lemo-opuscar assets release and checked
against packs.json. Allow about 1.4 GB for all five libraries plus temporary
download space. Only indexed FLAC/WAV recordings and metadata are cached.
Do not bundle the cache. Run S.info('snare') to see its variants.
Calling S.info() without a name loads every library.

Preserve NOTICE, LICENSE-MIT.txt and the font license files. When distributing
a film, put the credits returned by S.credits or out/audio.json in the end
credits or an accompanying credits file. Identify pitch, timing and mix changes.
The two mandatory recording credits are

- Salamander Grand Piano V3 by Alexander Holm, CC BY 3.0, https://creativecommons.org/licenses/by/3.0/ (piano).
- MuldjordKit by Lars Muldjord, FreePats version, https://www.drumgizmo.org/ , CC BY 4.0, https://creativecommons.org/licenses/by/4.0/ (drum_kit).

The remaining supported recordings are CC0. Credit Versilian Studios for
VSCO 2 CE and VCSL, FreePats and Karoryfer as applicable. The code license
applies to the adapted audio tools. No third-party directing guides, example
films, prompts or style sheets are included.

## Recording ranges

These are rounded sample-root spans measured from the shipped index. Favor
the middle of the range. Hits show variant names where applicable.

### Strings

- `violins` · G3–D6 · vsco2ce
- `violins_trem` · G3–D6 · vsco2ce
- `violins_pizz` · G3–D6 · vsco2ce
- `violins_spic` · G3–D6 · vsco2ce
- `violin` · G3–C7 · vsco2ce
- `violin_pizz` · G3–C7 · vsco2ce
- `violas` · C3–D6 · vsco2ce
- `violas_pizz` · C3–D6 · vsco2ce
- `cellos` · C2–F5 · vsco2ce
- `cellos_pizz` · C2–F5 · vsco2ce
- `cellos_spic` · C2–F5 · vsco2ce
- `contrabass` · F#1–B3 · vsco2ce
- `contrabass_pizz` · E1–B3 · vsco2ce
- `harp` · E1–F7 · vcsl

### Woodwinds

- `flute` · C4–C7 · vsco2ce
- `flute_stac` · A4–C7 · vsco2ce
- `piccolo` · G5–G7 · vsco2ce
- `clarinet` · D3–F#6 · vsco2ce
- `clarinet_stac` · D3–F6 · vsco2ce
- `oboe` · A#3–F6 · vsco2ce
- `oboe_stac` · A#3–F6 · vsco2ce
- `bassoon` · A#1–D#5 · vsco2ce
- `bassoon_stac` · A#1–C5 · vsco2ce
- `recorder` · F4–E6 · vcsl
- `ocarina` · A4–C#6 · vcsl
- `tenor_sax` · A#2–D6 · vcsl
- `tenor_sax_nv` · G#2–E6 · vcsl
- `tenor_sax_stac` · G#2–E6 · vcsl
- `alto_sax` · C#3–G#5 · karoryfer
- `harmonica` · C3–C7 · vcsl

### Brass

- `trumpet` · F3–C6 · vsco2ce
- `trumpet_stac` · F3–C6 · vsco2ce
- `trumpet_mute` · A#3–A5 · vsco2ce
- `horn` · A1–F5 · vsco2ce
- `horn_stac` · A1–F5 · vsco2ce
- `trombone` · A#1–F4 · vsco2ce
- `trombone_stac` · A#1–F4 · vsco2ce
- `tuba` · F1–D4 · vsco2ce
- `tuba_stac` · A1–D4 · vsco2ce

### Percussion

- `timpani` · F2–G3 · vsco2ce
- `glockenspiel` · G5–C8 · vcsl
- `xylophone` · G4–C8 · vcsl
- `marimba` · F2–C7 · vcsl
- `vibraphone` · F3–E6 · vcsl
- `vibraphone_hard` · F3–E6 · vcsl
- `vibraphone_bowed` · A3–E6 · vcsl
- `tubular_bells` · C4–E5 · vcsl
- `hand_chimes` · C4–C7 · vcsl
- `kalimba` · F3–C#5 · freepats
- `mbira` · G2–C#7 · vcsl
- `hang` · A3–D5 · freepats
- `glass` · A#4–F6 · freepats
- `bass_drum` · unpitched · vsco2ce
- `gran_cassa` · hits hit, roll, roll_fast, cresc, rub · vcsl
- `snare` · hits on, off, roll, roll_off · vsco2ce
- `snare2` · hits on, off, roll, stick, taps · vcsl
- `toms` · hits high, low, high_mallet, low_mallet, roll · vcsl
- `crash` · unpitched · vsco2ce
- `clash` · hits crash, short · vcsl
- `sus_cymbal` · hits hit, stick, bell, roll, cresc, bow, scrape · vcsl
- `gong` · unpitched · vsco2ce
- `gong2` · hits big, small, scrape · vcsl
- `triangle` · hits open, muted, semi, roll · vcsl
- `tambourine` · unpitched · vsco2ce
- `claves` · unpitched · vsco2ce
- `cowbell` · unpitched · vsco2ce
- `sleighbells` · unpitched · vsco2ce
- `log_drum` · hits hi, lo · vsco2ce
- `woodblock` · hits a, b, c · vcsl
- `frame_drum` · hits large, small, large_muted, small_muted, hand · vcsl
- `hihat` · hits closed, open, loose, pedal · vcsl
- `cajon` · hits bass, slap, tone · vcsl
- `conga` · hits conga, quinto, tumba, muted · vcsl
- `claps` · hits group, solo · vcsl
- `shaker` · hits down, up, slap, roll · vcsl
- `nepal_bells` · unpitched · vcsl
- `world_perc` · hits cajon_flamenco_1, cajon_flamenco_3, cajon_flamenco_2, bongo_muted, bongo_high, bongo_low_low_velocity, bongo_low_high_velocity, egg_shaker_slow, egg_shaker_fast, egg_shaker_soft, tambourine, tambourine_fast, hand_clap, claves, castanets, conga, low_conga, high_conga, muted_conga, muted_low_conga, maracas_fw, maracas_bw, darbuka_doom, darbuka_tak, darbuka_pa · freepats
- `drum_kit` · hits kick_drum_left, kick_drum_right, snare_1, snare_2, hi_hat_closed, hi_hat_open, ride_left, ride_bell_left, ride_right, ride_bell_right, crash_left, crash_right, china, tom_1, tom_2, tom_3, tom_4, snare_rest_1, snare_rest_2 · freepats

### Keyboards

- `piano` · A0–C8 · salamander
- `upright` · C1–G7 · vsco2ce
- `honky_tonk` · G#0–B7 · freepats
- `harpsichord` · F#1–B5 · vcsl
- `organ` · C2–C7 · vsco2ce
- `organ_soft` · C2–C7 · vsco2ce
- `organ_pedal` · F#1–F#4 · vsco2ce
- `accordion` · B2–G5 · freepats

### Plucked

- `guitar_nylon` · G1–C6 · freepats
- `ukulele` · B2–C6 · freepats
- `electric_guitar` · C2–C#6 · freepats
- `electric_bass` · E1–D#2 · freepats
- `jazz_bass` · C1–C4 · karoryfer
- `strumstick` · D3–A5 · vcsl
- `dan_tranh` · B2–B5 · vcsl
- `dan_tranh_trem` · B2–B5 · vcsl

### Folk

- `erhu` · D4–A5 · karoryfer
- `erhu_stac` · D4–A5 · karoryfer
- `bagpipe` · G2–G5 · freepats
