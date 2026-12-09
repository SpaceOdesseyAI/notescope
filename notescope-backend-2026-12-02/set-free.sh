#!/usr/bin/env bash
# Change the free-identification allowance in ONE step.
#
#   ./set-free.sh 20
#
# The limit is enforced in two places that do not see each other, so changing
# only one leaves the App saying "N of 20 left" while the server counts down a
# different number. This writes the same value into both:
#
#   notescope-backend-2026-12-02/server.js              FREE_TOTAL_LIMIT
#   notescope-uniapp-2026-12-07/utils/plan.js           FREE_LIMIT
#
# then runs ./deploy.sh, which syntax-checks, uploads, restarts and curls
# /health to prove the server picked it up.
#
# The App-side number is a compiled constant, so the on-screen counter only
# changes after you re-run to the iOS base in HBuilderX
# (停止运行 → 运行 → 运行到手机或模拟器 → 运行到 iOS App 基座).
# The server limit is already live before that; the rebuild only fixes the label.
set -euo pipefail

cd "$(dirname "$0")"

APP_DIR="${NS_APP_DIR:-../notescope-uniapp-2026-12-07}"
PLAN="$APP_DIR/utils/plan.js"
N="${1:-}"

if [ -z "$N" ]; then
  echo "usage: $0 <free-identification-count>     e.g. $0 20"
  exit 1
fi
case "$N" in
  *[!0-9]*) echo "!! the argument must be a whole number (got '$N')"; exit 1 ;;
esac
[ -f "$PLAN" ] || { echo "!! cannot find $PLAN — set NS_APP_DIR to the uni-app folder"; exit 1; }

PRE_SERVER="$(mktemp)"
PRE_PLAN="$(mktemp)"
cp -p server.js "$PRE_SERVER"
cp -p "$PLAN" "$PRE_PLAN"
restore() {
  cp -p "$PRE_SERVER" server.js
  cp -p "$PRE_PLAN" "$PLAN"
  rm -f "$PRE_SERVER" "$PRE_PLAN"
}
trap restore EXIT

echo "==> setting the free allowance to $N in both places"

# $ENV{} + /e so the captured "; // free users: " is not read as $1<digits>.
FREE_TOTAL="$N" perl -0pi -e 's/const FREE_TOTAL_LIMIT = \d+(; \/\/ free users: )\d+/"const FREE_TOTAL_LIMIT = $ENV{FREE_TOTAL}$1$ENV{FREE_TOTAL}"/e' server.js
perl -0pi -e "s/^export const FREE_LIMIT = \d+;/export const FREE_LIMIT = $N;/m" "$PLAN"

NOW_SERVER="$(sed -n 's/^const FREE_TOTAL_LIMIT = \([0-9]*\);.*/\1/p' server.js)"
NOW_PLAN="$(sed -n 's/^export const FREE_LIMIT = \([0-9]*\);.*/\1/p' "$PLAN")"

if [ "$NOW_SERVER" != "$N" ] || [ "$NOW_PLAN" != "$N" ]; then
  restore
  echo "!! rewrite did not land (server.js=${NOW_SERVER:-none}, plan.js=${NOW_PLAN:-none}) — both files restored, nothing deployed"
  exit 1
fi
if ! node --check server.js >/dev/null 2>&1; then
  restore
  echo "!! server.js does not parse after the rewrite — both files restored, nothing deployed"
  exit 1
fi
if ! node --check "$PLAN" >/dev/null 2>&1 && ! grep -q "^export const FREE_LIMIT = $N;" "$PLAN"; then
  restore
  echo "!! $PLAN looks damaged — both files restored, nothing deployed"
  exit 1
fi
rm -f "$PRE_SERVER" "$PRE_PLAN"
trap - EXIT

echo "    server.js  FREE_TOTAL_LIMIT = $NOW_SERVER"
echo "    plan.js    FREE_LIMIT      = $NOW_PLAN"
echo
echo "==> deploying the backend (uploads, restarts, verifies /health)"
./deploy.sh

echo
echo "==> server side is live at $N free identifications."
echo "    The App will still print the old number until you re-run it to the iOS"
echo "    base in HBuilderX (停止运行 → 运行 → 运行到手机或模拟器 → 运行到 iOS App 基座)."
