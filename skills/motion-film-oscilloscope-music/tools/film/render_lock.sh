#!/bin/bash
# Usage: ./render_lock.sh <command...>   runs the command while holding a machine-wide render lock (one render at a time)
L=/tmp/skill-factory-render.lock
until mkdir "$L" 2>/dev/null; do sleep 5; done
trap 'rmdir "$L"' EXIT
"$@"
