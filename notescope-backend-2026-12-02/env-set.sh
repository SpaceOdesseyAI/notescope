#!/usr/bin/env bash
# Change one production setting in the backend's .env, restart the service and
# verify it took effect.
#
#   ./env-set.sh OPENAI_MODEL MiniMax-M4
#   ./env-set.sh OPENAI_MODEL MiniMax-M3.1-Flash        # roll back
#   ./env-set.sh OPENAI_API_KEY -                        # read a secret from
#   ./env-set.sh VISION_PROVIDER openai OPENAI_MODEL MiniMax-M4    # several at once
#
# Keys whose name looks like a secret are never printed, and a value given as an
# argument is visible to anyone running ps on this machine — for those, use "-"
# and paste it at the prompt instead.
#
# The app does not need a rebuild for any of this: /identify keeps the same
# shape, only the model behind it changes.
set -euo pipefail

HOST="${NS_SSH_HOST:-101.37.81.49}"
DIR="${NS_REMOTE_DIR:-/www/wwwroot/notescope-backend}"
UNIT="${NS_UNIT:-notescope-backend}"
HEALTH="${NS_HEALTH_URL:-https://ykp.yuchetech.com/notescope/health}"
SSH_OPTS=(-o StrictHostKeyChecking=no -o UserKnownHostsFile=/dev/null -o LogLevel=ERROR)

if [ $# -lt 2 ] || [ $(( $# % 2 )) -ne 0 ]; then
  echo "usage: $0 KEY VALUE [KEY VALUE ...]   (VALUE = '-' reads it from stdin)"
  exit 1
fi

secret() { case "$1" in *KEY*|*SECRET*|*TOKEN*|*PASSWORD*) return 0 ;; *) return 1 ;; esac; }
show() { if secret "$1"; then echo '***'; else printf '%s' "$2"; fi; }
q() { printf "'%s'" "$(printf '%s' "$1" | sed "s/'/'\\\\''/g")"; }

PAIRS=()
while [ $# -ge 2 ]; do
  KEY="$1"; VAL="$2"; shift 2
  case "$KEY" in
    *[!A-Za-z0-9_]*|'') echo "!! '$KEY' is not a valid env var name"; exit 1 ;;
  esac
  if [ "$VAL" = "-" ]; then
    read -rs -p "value for $KEY: " VAL; echo
  fi
  [ -n "$VAL" ] || { echo "!! empty value for $KEY — refusing"; exit 1; }
  PAIRS+=("$KEY=$VAL")
  echo "==> $KEY = $(show "$KEY" "$VAL")"
done

TS="$(date +%Y%m%d-%H%M%S)"
ARGS=""
for PAIR in "${PAIRS[@]}"; do
  ARGS+=" $(q "${PAIR%%=*}") $(q "${PAIR#*=}")"
done

echo "==> applying on root@$HOST"
if ! ssh -o BatchMode=yes -o ConnectTimeout=8 "${SSH_OPTS[@]}" "root@$HOST" true 2>/dev/null; then
  echo "!! this machine has no ssh key on $HOST — install the key first, or edit .env by hand in the panel"
  exit 1
fi

# Values travel as argv, never as part of the remote command text, and awk gets
# them with -v so they are data rather than code.
ssh "${SSH_OPTS[@]}" "root@$HOST" \
  "NS_DIR=$(q "$DIR") NS_UNIT=$(q "$UNIT") NS_TS=$(q "$TS") bash -s --$ARGS" <<'REMOTE'
set -eu
cd "$NS_DIR"
cp -p .env ".env.bak-$NS_TS" 2>/dev/null || : >".env.bak-$NS_TS"
while [ $# -ge 2 ]; do
  k="$1"; v="$2"; shift 2
  awk -v k="$k" -v v="$v" '
    BEGIN { found = 0 }
    $0 ~ "^"k"=" { print k "=" v; found = 1; next }
    { print }
    END { if (!found) print k "=" v }
  ' .env >.env.new && mv .env.new .env
  case "$k" in
    *KEY*|*SECRET*|*TOKEN*|*PASSWORD*) echo "    $k=***" ;;
    *) echo "    $k=$v" ;;
  esac
done
systemctl restart "$NS_UNIT"
sleep 2
echo "    service: $(systemctl is-active "$NS_UNIT")"
REMOTE

echo
echo "==> verifying $HEALTH"
curl -s -m 20 "$HEALTH" | python3 -c "
import json,sys
d = json.load(sys.stdin)
print('   ok=%s provider=%s model=%s freeTotalLimit=%s scansToday=%s' % (
    d.get('ok'), d.get('provider'), d.get('model'),
    d.get('freeTotalLimit'), d.get('scansToday')))
"
echo "   backup of the previous .env: $DIR/.env.bak-$TS"
