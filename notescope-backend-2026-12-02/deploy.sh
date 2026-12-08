#!/usr/bin/env bash
# Redeploy the NoteScope vision backend to the production box and restart it.
#
#   ./deploy.sh              deploy server.js as it is
#   ./deploy.sh 20           first set the free-plan total to 20 identifications,
#                            then deploy (the number is written into server.js,
#                            so the repo and the box keep the same limit)
#
# Only if the machine you run this from has no ssh key on the box:
#
#   NS_SSH_PW='<root password>' ./deploy.sh 20
#
# What it does, in order: optionally rewrites FREE_TOTAL_LIMIT in server.js,
# backs up the files currently running on the server, uploads server.js +
# fetch-shim.js, syntax-checks the new server.js with the server's own Node 16,
# and only then restarts the systemd unit. If the check fails nothing is
# restarted and the backups stay put.
set -euo pipefail

HOST="${NS_SSH_HOST:-101.37.81.49}"
DIR="${NS_REMOTE_DIR:-/www/wwwroot/notescope-backend}"
UNIT="${NS_UNIT:-notescope-backend}"
NODE="${NS_REMOTE_NODE:-/www/server/nodejs/v16.20.2/bin/node}"
HEALTH="${NS_HEALTH_URL:-https://ykp.yuchetech.com/notescope/health}"
SSH_OPTS=(-o StrictHostKeyChecking=no -o UserKnownHostsFile=/dev/null -o LogLevel=ERROR)

cd "$(dirname "$0")"

FREE_TOTAL="${1:-}"
if [ -n "$FREE_TOTAL" ]; then
  case "$FREE_TOTAL" in
    *[!0-9]*) echo "!! the argument is the free-plan total, in whole numbers (got '$FREE_TOTAL')"; exit 1 ;;
  esac
  echo "==> setting FREE_TOTAL_LIMIT = $FREE_TOTAL in server.js"
  PRE="$(mktemp)"
  cp -p server.js "$PRE"
  # $ENV{} + /e so the captured "; // free users: " is not read as $1<digits>.
  FREE_TOTAL="$FREE_TOTAL" perl -0pi -e 's/const FREE_TOTAL_LIMIT = \d+(; \/\/ free users: )\d+/"const FREE_TOTAL_LIMIT = $ENV{FREE_TOTAL}$1$ENV{FREE_TOTAL}"/e' server.js
  NOW="$(sed -n 's/^const FREE_TOTAL_LIMIT = \([0-9]*\);.*/\1/p' server.js)"
  if [ "$NOW" != "$FREE_TOTAL" ] || ! node --check server.js >/dev/null 2>&1; then
    cp -p "$PRE" server.js
    rm -f "$PRE"
    echo "!! rewrite left server.js unreadable (parsed value: '${NOW:-none}') — restored locally, nothing deployed"
    exit 1
  fi
  rm -f "$PRE"
  echo "    server.js now allows $NOW free identifications"
fi

echo "==> local syntax check"
node --check server.js
echo "    server.js parses"

TS="$(date +%Y%m%d-%H%M%S)"
BACKUP="cd $DIR && cp -p server.js server.js.bak-$TS && cp -p fetch-shim.js fetch-shim.js.bak-$TS && echo BACKUP_OK"
DEPLOY="cd $DIR && $NODE --check server.js && echo CHECK_OK && systemctl restart $UNIT && sleep 2 && systemctl is-active $UNIT && journalctl -u $UNIT --no-pager -n 6 | tail -n 6"

if ssh -o BatchMode=yes -o ConnectTimeout=8 "${SSH_OPTS[@]}" "root@$HOST" true 2>/dev/null; then
  echo "==> using the ssh key already installed on root@$HOST (no password)"
  ssh "${SSH_OPTS[@]}" "root@$HOST" "$BACKUP"
  scp "${SSH_OPTS[@]}" server.js fetch-shim.js "root@$HOST:$DIR/"
  ssh "${SSH_OPTS[@]}" "root@$HOST" "$DEPLOY"
else
  PW="${NS_SSH_PW:?this machine has no ssh key on $HOST — set NS_SSH_PW to the root password}"
  EXP="$(mktemp)"
  trap 'rm -f "$EXP"' EXIT
  cat >"$EXP" <<'TCL'
set timeout 180
set host $env(NS_SSH_HOST)
set dir $env(NS_REMOTE_DIR)
set backup $env(NS_BACKUP)
set deploy $env(NS_DEPLOY)

proc pass { } {
  expect {
    -re {(?i)password:} { send "$env(NS_SSH_PW)\r"; exp_continue }
    timeout { puts "\nTIMEOUT waiting for password prompt"; exit 1 }
    eof
  }
}

puts "==> backing up the files that are running now"
spawn ssh -o StrictHostKeyChecking=no -o UserKnownHostsFile=/dev/null -o LogLevel=ERROR root@$host $backup
pass

puts "==> uploading server.js + fetch-shim.js"
spawn scp -o StrictHostKeyChecking=no -o UserKnownHostsFile=/dev/null -o LogLevel=ERROR server.js fetch-shim.js root@$host:$dir/
pass

puts "==> checking then restarting the service"
spawn ssh -o StrictHostKeyChecking=no -o UserKnownHostsFile=/dev/null -o LogLevel=ERROR root@$host $deploy
pass
TCL
  export NS_SSH_HOST="$HOST" NS_REMOTE_DIR="$DIR" NS_BACKUP="$BACKUP" NS_DEPLOY="$DEPLOY"
  expect "$EXP"
fi

echo
echo "==> verifying $HEALTH"
curl -s -m 20 "$HEALTH" | python3 -c "
import json,sys
d = json.load(sys.stdin)
print('   ok=%s provider=%s model=%s freeTotalLimit=%s scansToday=%s' % (
    d.get('ok'), d.get('provider'), d.get('model'),
    d.get('freeTotalLimit'), d.get('scansToday')))
"
