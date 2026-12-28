#!/usr/bin/env bash
# Post-deploy check of the live site with plain HTTP requests.
# (Hostinger's CDN stalls headless browsers on GitHub's runners, so the full
# Playwright suite runs against the build before deploy instead.)
set -uo pipefail
BASE="${BASE_URL:-https://alvarofernandes.com}"
FAILS=0

fetch() { # fetch <path> -> sets STATUS and BODY
  BODY=$(curl -sS --retry 3 --retry-all-errors --retry-delay 5 --max-time 20 \
    -w '\n%{http_code}' "$BASE$1" 2>/dev/null) || true
  STATUS=${BODY##*$'\n'}
  BODY=${BODY%$'\n'*}
}

check() { # check <path> <expected status> [text the body must contain]
  fetch "$1"
  if [[ "$STATUS" != "$2" ]]; then
    echo "FAIL $1: status $STATUS, expected $2"; FAILS=$((FAILS + 1)); return
  fi
  if [[ -n "${3:-}" && "$BODY" != *"$3"* ]]; then
    echo "FAIL $1: body does not contain \"$3\""; FAILS=$((FAILS + 1)); return
  fi
  echo "ok   $1 ($STATUS)"
}

check /                        200 "Alvaro Augusto Fernandes | Full Stack Developer"
check /                        200 'property="og:image" content="https://alvarofernandes.com/og.png"'
check /projects/splitshift/    200 "SplitShift case study"
check /projects/tradieone/     200 "TradieOne case study"
check /projects/splitshift     301
check /og.png                  200
check /robots.txt              200 "Sitemap:"
check /sitemap.xml             200 "/projects/splitshift/"
check /favicon.ico             200
check /alvaro.webp             200
check /llms.txt                200 "Alvaro Augusto Fernandes"
check /this-page-does-not-exist/ 404 "Page not found"

# Security headers from public/.htaccess
HEADERS=$(curl -sSI --retry 3 --max-time 20 "$BASE/" 2>/dev/null | tr -d '\r')
for h in "strict-transport-security" "x-content-type-options: nosniff" "referrer-policy"; do
  if grep -qi "^$h" <<<"$HEADERS"; then echo "ok   header $h"; else echo "FAIL header $h missing"; FAILS=$((FAILS + 1)); fi
done

# The CV must be a real PDF, and every image/script the home page uses must load.
CV=$(curl -sS --retry 3 --max-time 30 "$BASE/Alvaro_resume.pdf" 2>/dev/null | head -c 5)
if [[ "$CV" == "%PDF-" ]]; then echo "ok   /Alvaro_resume.pdf (PDF)"; else echo "FAIL /Alvaro_resume.pdf is not a PDF"; FAILS=$((FAILS + 1)); fi

fetch /
for asset in $(grep -oE '(src|href)="/[^"]+\.(js|css|webp|png|jpg|svg)' <<<"$BODY" | cut -d'"' -f2 | sort -u); do
  check "$asset" 200
done

if (( FAILS > 0 )); then echo "$FAILS check(s) failed"; exit 1; fi
echo "All live checks passed"
