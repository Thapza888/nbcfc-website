#!/usr/bin/env bash
# ============================================================
# NBCFC resources-card image builder
# HTML -> 1920x1080 PNG (rendered 2x, downsampled for crisp text)
#
# Usage:  bash build-card.sh
# Output: dist/<slug>.png
# ============================================================
set -euo pipefail

HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
SLUG="${1:-series-card-image}"
SRC="$HERE/$SLUG.html"
OUT_DIR="$HERE/dist"
RAW="$OUT_DIR/$SLUG@2x.png"
OUT="$OUT_DIR/$SLUG.png"

CHROME="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
[ -x "$CHROME" ] || { echo "FATAL: no Chrome binary"; exit 1; }
[ -f "$SRC" ] || { echo "FATAL: source not found: $SRC"; exit 1; }

mkdir -p "$OUT_DIR"
rm -f "$RAW" "$OUT"

# Render at 1920x1080 with a 2x device scale factor -> 3840x2160
"$CHROME" \
  --headless=new \
  --disable-gpu \
  --no-sandbox \
  --allow-file-access-from-files \
  --hide-scrollbars \
  --force-device-scale-factor=2 \
  --window-size=1920,1080 \
  --virtual-time-budget=15000 \
  --screenshot="$RAW" \
  "file://$SRC" 2>/dev/null

[ -s "$RAW" ] || { echo "FATAL: screenshot not produced"; exit 1; }

PY="/Users/nbcfcdesign/.workbuddy-ai/binaries/python/envs/default/bin/python"
"$PY" - "$RAW" "$OUT" <<'PY'
import sys
from PIL import Image
src, dst = sys.argv[1], sys.argv[2]
im = Image.open(src).convert("RGB")
im = im.resize((1920, 1080), Image.LANCZOS)
im.save(dst, "PNG", optimize=True)
print(f"OK  {dst}  {im.size[0]}x{im.size[1]}")
PY
