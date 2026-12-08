#!/usr/bin/env bash
# Redeploy the NoteScope vision backend to the production box and restart it.
#
#   NS_SSH_PW='<root password>' ./deploy.sh
#
# What it does, in order: backs up the files currently running on the server,
# uploads server.js + fetch-shim.js, syntax-checks the new server.js with the
# server's own Node 16, and only then restarts the systemd unit. If the check
# fails nothing is restarted and the backups stay put.
set -euo pipefail

HOST="${NS_SSH_HOST:-101.37.81.49}"
DIR="${NS_REMOTE_DIR:-/www/wwwroot/notescope-backend}"
UNIT="${NS_UNIT:-notescope-backend}"
NODE="${NS_REMOTE_NODE:-/www/server/nodejs/v16.20.2/bin/node}"
HEALTH="${NS_HEALTH_URL:-https://ykp.yuchetech.com/notescope/health}"
PW="${NS_SSH_PW:?set NS_SSH_PW to the ssh password for root@$HOST}"

cd "$(dirname "$0")"

echo "==> local syntax check"
node --check server.js
echo "    server.js parses"

TS="$(date +%Y%m%d-%H%M%S)"
EXP="$(mktemp)"
trap 'rm -f "$EXP"' EXIT

cat >"$EXP" <<'TCL'
set timeout 180
set host $env(NS_SSH_HOST)
set dir $env(NS_REMOTE_DIR)
set unit $env(NS_UNIT)
set node $env(NS_REMOTE_NODE)
set ts $env(NS_STAMP)

proc pass { } {
  expect {
    -re {(?i)password:} { send "$env(NS_SSH_PW)\r"; exp_continue }
    timeout { puts "\nTIMEOUT waiting for password prompt"; exit 1 }
    eof
  }
}

puts "==> backing up the files that are running now"
spawn ssh -o StrictHostKeyChecking=no -o UserKnownHostsFile=/dev/null -o LogLevel=ERROR root@$host "cd $dir && cp -p server.js server.js.bak-$ts && cp -p fetch-shim.js fetch-shim.js.bak-$ts && echo BACKUP_OK && ls -l server.js.bak-$ts"
pass

puts "==> uploading server.js + fetch-shim.js"
spawn scp -o StrictHostKeyChecking=no -o UserKnownHostsFile=/dev/null -o LogLevel=ERROR server.js fetch-shim.js root@$host:$dir/
pass

puts "==> checking then restarting $unit"
spawn ssh -o StrictHostKeyChecking=no -o UserKnownHostsFile=/dev/null -o LogLevel=ERROR root@$host "cd $dir && $node --check server.js && echo CHECK_OK && systemctl restart $unit && sleep 2 && systemctl is-active $unit && journalctl -u $unit --no-pager -n 6 | tail -n 6"
pass
TCL

export NS_SSH_HOST="$HOST" NS_REMOTE_DIR="$DIR" NS_UNIT="$UNIT" NS_REMOTE_NODE="$NODE" NS_STAMP="$TS"
expect "$EXP"

echo
echo "==> verifying $HEALTH"
curl -s -m 20 "$HEALTH" | python3 -c "
import json,sys
d = json.load(sys.stdin)
print('   ok=%s provider=%s model=%s freeTotalLimit=%s scansToday=%s' % (
    d.get('ok'), d.get('provider'), d.get('model'),
    d.get('freeTotalLimit'), d.get('scansToday')))
"
