#!/usr/bin/env bash
# ============================================================
# NBCFC discussion-guide builder
# HTML -> print-ready A4 PDF via headless Chrome.
#
# Usage:  bash build.sh
# Output: dist/<slug>.pdf
# ============================================================
set -euo pipefail

HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
SLUG="${1:-biblical-framework-wealth}"
SRC="$HERE/$SLUG.html"
OUT_DIR="$HERE/dist"
OUT="$OUT_DIR/$SLUG.pdf"

CHROME="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
[ -x "$CHROME" ] || CHROME="/Users/nbcfcdesign/Library/Caches/ms-playwright/chromium-1243/chrome-mac/Chromium.app/Contents/MacOS/Chromium"
[ -x "$CHROME" ] || { echo "FATAL: no Chrome/Chromium binary found"; exit 1; }

[ -f "$SRC" ] || { echo "FATAL: source not found: $SRC"; exit 1; }

mkdir -p "$OUT_DIR"
rm -f "$OUT"

"$CHROME" \
  --headless=new \
  --disable-gpu \
  --no-sandbox \
  --no-pdf-header-footer \
  --allow-file-access-from-files \
  --font-render-hinting=none \
  --virtual-time-budget=20000 \
  --print-to-pdf="$OUT" \
  "file://$SRC" 2>/dev/null

[ -s "$OUT" ] || { echo "FATAL: PDF not produced"; exit 1; }

SIZE=$(stat -f%z "$OUT")
echo "OK  $OUT  (${SIZE} bytes)"
