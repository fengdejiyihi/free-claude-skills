#!/usr/bin/env bash
# Downloads the free Skills from relay.dreamcavy.com into skills/<slug>/.
# Run from the repo root: ./scripts/sync.sh
set -euo pipefail
cd "$(dirname "$0")/.."
tmp="$(mktemp -d)"; trap 'rm -rf "$tmp"' EXIT
cut -f2 skills.tsv | while read -r slug; do
  [ -n "$slug" ] || continue
  echo "== $slug"
  curl -fsSL "https://relay.dreamcavy.com/skills/$slug/download" -o "$tmp/$slug.zip"
  rm -rf "$tmp/x" && mkdir "$tmp/x" && unzip -q "$tmp/$slug.zip" -d "$tmp/x"
  src="$tmp/x"
  # if the zip holds one top folder, use its contents
  if [ "$(ls -A "$src" | wc -l)" -eq 1 ] && [ -d "$src/$(ls -A "$src")" ]; then src="$src/$(ls -A "$src")"; fi
  rm -rf "skills/$slug" && mkdir -p "skills/$slug" && cp -R "$src/." "skills/$slug/"
  find "skills/$slug" -name '__pycache__' -prune -exec rm -rf {} + ; find "skills/$slug" -name '.DS_Store' -delete
  [ -f "skills/$slug/SKILL.md" ] || echo "   WARNING: no SKILL.md in $slug"
done
echo "Done. Check: git status && du -sh skills"
