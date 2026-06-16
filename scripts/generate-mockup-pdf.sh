#!/usr/bin/env bash
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
OUT="$ROOT/docs/pdf/UAA-MVP-UI-Mockup.pdf"
HTML="$ROOT/design/mockups/screens-print.html"

mkdir -p "$ROOT/docs/pdf"

google-chrome \
  --headless=new \
  --no-sandbox \
  --disable-gpu \
  --user-data-dir=/tmp/chrome-pdf-profile \
  --print-to-pdf="$OUT" \
  --no-pdf-header-footer \
  "file://$HTML" 2>/dev/null

echo "✓ UAA-MVP-UI-Mockup.pdf ($(du -h "$OUT" | cut -f1))"
