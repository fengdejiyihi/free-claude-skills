#!/bin/bash
# Adapted from lemo-opuscar (MIT)
# Copyright (c) 2026 SecondFirst Pty Ltd, trading as LemoLab
set -euo pipefail
export LC_ALL=C
[[ $# == 3 ]] || exit 2
tmp=$(mktemp -d "$(dirname "$3")/.mux.XXXXXX")
trap 'rm -f "$tmp/output.mp4"; rmdir "$tmp"' EXIT
v=(-c:v libx264 -pix_fmt yuv420p -crf 18)
if [[ $(ffprobe -v error -select_streams v:0 -show_entries stream=codec_name,pix_fmt -of csv=p=0 "$1") == h264,yuv420p ]]; then v=(-c:v copy); fi
for ceiling in .87 .79 .70; do
  ffmpeg -v error -xerror -y -i "$1" -i "$2" -map 0:v:0 -map 1:a:0 "${v[@]}" \
    -af "aresample=192000,alimiter=limit=$ceiling:level=0:latency=1,aresample=48000,apad" \
    -c:a aac -b:a 192k -shortest -movflags +faststart "$tmp/output.mp4"
  stats=$(ffmpeg -hide_banner -nostats -i "$tmp/output.mp4" -vn -af ebur128=peak=true -f null - 2>&1 | tail -14)
  echo "$stats"
  if awk '/Peak:/{ok=($2+0 <= -1 || $2=="-inf")} END{exit !ok}' <<<"$stats"; then
    mv "$tmp/output.mp4" "$3"
    exit 0
  fi
done
echo 'AAC true peak exceeds -1 dBTP' >&2
exit 1
