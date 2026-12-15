#!/bin/bash
set -euo pipefail
cd "$(dirname "$0")"
film=$PWD
if [[ -f ../tools/audio/mix.py ]]; then
  kit=$(cd ../tools && pwd)
  lock="$kit/film/render_lock.sh"
else
  kit=${KIT_DIR:-}
  p=$film
  while [[ -z "$kit" && "$p" != / ]]; do
    if [[ -f "$p/kit/audio/mix.py" ]]; then kit="$p/kit"; break; fi
    p=$(dirname "$p")
  done
  : "${kit:?Set KIT_DIR to the absolute b12v/kit path}"
  lock="$kit/film/render_slot.sh"
  if [[ -x "$kit/../.venv/bin/python3" ]]; then export PATH="$kit/../.venv/bin:$PATH"; fi
fi
export PYTHONDONTWRITEBYTECODE=1 HYPERFRAMES_NO_TELEMETRY=1
export HYPERFRAMES_CACHE_DIR="${HYPERFRAMES_CACHE_DIR:-$film/out/.hf-cache}"
if [[ -z "${HYPERFRAMES_BROWSER_PATH:-}" ]]; then
  for chrome in "$HOME"/Library/Caches/ms-playwright/chromium_headless_shell-*/chrome-headless-shell-*/chrome-headless-shell; do
    if [[ -x "$chrome" ]]; then export HYPERFRAMES_BROWSER_PATH="$chrome"; fi
  done
fi
mkdir -p out
node "$kit/film/export_cues.mjs" "$film"
python3 "$kit/film/readcheck" "$film"
fps=30; quality=standard; target=video; final=film; crf=18
if [[ "${PREVIEW:-0}" == 1 ]]; then
  fps=12; quality=draft; target=preview-video; final=preview; crf=26
fi
if [[ "${FILM_RENDERER:-hyperframes}" == skia ]]; then
  export NODE_PATH="$film/out/skia/node_modules"
  if [[ ! -d "$NODE_PATH/@napi-rs/canvas" ]]; then
    npm install --prefix out/skia --cache "$film/out/npm-cache" --ignore-scripts --no-audit --no-fund @napi-rs/canvas@1.2.1 gsap@3.14.2
  fi
  bash "$lock" bash -eo pipefail -c 'node capture.cjs "$1" | ffmpeg -v error -y -f rawvideo -pix_fmt rgba -s 1920x1080 -r "$1" -i - -c:v libx264 -threads 4 -preset fast -crf "$2" -maxrate 4000k -bufsize 6000k -pix_fmt yuv420p -movflags +faststart "out/$3.mp4"' _ "$fps" "$crf" "$target"
else
  bash "$lock" npx --yes hyperframes@0.10.33 render "$film" -o "$film/out/$target.mp4" -q "$quality" --fps "$fps" --quiet -w 2
fi
python3 "$kit/audio/mix.py" score.py out
PYTHONPATH="$kit/audio" python3 electronics.py
bash "$kit/audio/mux.sh" "out/$target.mp4" out/mix.wav "out/$final.mp4"
