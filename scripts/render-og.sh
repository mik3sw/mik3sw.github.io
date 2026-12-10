#!/usr/bin/env bash
# Renders the social preview (scripts/og/og-card.tsx) to public/og.png with
# the site's own fonts and dither engine. Needs the dev server running.
#   npm run og            (dev server on port 3000)
#   npm run og -- 3001    (another port)
set -euo pipefail
cd "$(dirname "$0")/.."
PORT="${1:-3000}"
CHROME="${CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"
ROUTE="app/og-render"

mkdir -p "$ROUTE"
cp scripts/og/page.tsx "$ROUTE/page.tsx"
trap 'rm -rf "$ROUTE"' EXIT

# Wait for the dev server to compile the route.
until curl -sf "http://localhost:$PORT/og-render" >/dev/null; do sleep 1; done

"$CHROME" --headless=new --hide-scrollbars --use-angle=swiftshader --enable-unsafe-swiftshader \
  --force-prefers-reduced-motion --user-data-dir="$(mktemp -d)" \
  --window-size=1200,630 --force-device-scale-factor=1 \
  --virtual-time-budget=15000 --screenshot="$PWD/public/og.png" \
  "http://localhost:$PORT/og-render" >/dev/null 2>&1

echo "wrote public/og.png"
