#!/usr/bin/env bash
# ============================================================
# NBCFC discussion-guide asset builder (CI)
# Renders the Prince of Peace guide to a print-ready A4 PDF and
# the resources card to an 800x450 JPEG thumbnail, using the
# HTML sources and fonts already in this repository.
#
# Usage:  bash tools/discussion-guide/build-assets-ci.sh
# Output: public/The Prince of Peace - Discussion Guide.pdf
#         public/prince-of-peace-thumb.jpg
# ============================================================
set -euo pipefail

HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
ROOT="$(cd "$HERE/../.." && pwd)"

CHROME="${CHROME:-}"
if [ -z "$CHROME" ]; then
  for c in google-chrome google-chrome-stable chromium chromium-browser; do
    if command -v "$c" >/dev/null 2>&1; then CHROME="$(command -v "$c")"; break; fi
  done
fi
[ -n "$CHROME" ] && [ -x "$CHROME" ] || { echo "FATAL: no Chrome/Chromium binary found"; exit 1; }

PDF="$ROOT/public/The Prince of Peace - Discussion Guide.pdf"
mkdir -p "$ROOT/public" "$HERE/dist"

"$CHROME" \
  --headless=new \
  --disable-gpu \
  --no-sandbox \
  --no-pdf-header-footer \
  --allow-file-access-from-files \
  --font-render-hinting=none \
  --virtual-time-budget=20000 \
  --print-to-pdf="$PDF" \
  "file://$HERE/prince-of-peace.html"

[ -s "$PDF" ] || { echo "FATAL: PDF not produced"; exit 1; }

RAW="$HERE/dist/prince-of-peace-card@2x.png"
rm -f "$RAW"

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
  "file://$HERE/prince-of-peace-card.html"

[ -s "$RAW" ] || { echo "FATAL: card screenshot not produced"; exit 1; }

python3 - "$RAW" "$ROOT/public/prince-of-peace-thumb.jpg" <<'PY'
import sys
from PIL import Image

src, out = sys.argv[1], sys.argv[2]
im = Image.open(src).convert("RGB").resize((800, 450), Image.LANCZOS)
im.save(out, "JPEG", quality=88, optimize=True, progressive=True)
print("wrote", out)
PY

ls -l "$PDF" "$ROOT/public/prince-of-peace-thumb.jpg"
echo "OK"
