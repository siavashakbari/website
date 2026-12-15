#!/bin/bash
# Install as root on the host. A push cannot update this supervisor.
set -euo pipefail
exec 9>/run/studio-deploy.lock
flock -n 9 || exit 0
repo=https://github.com/siavashakbari/website.git
base=/var/lib/studio-build
live=/srv/studio
cd "$base"
as_builder() { runuser -u studio_build -- env GIT_TERMINAL_PROMPT=0 "$@"; }
tip() {
  as_builder timeout 70 git ls-remote --exit-code "$repo" refs/heads/main | cut -f1
}
sha=$(tip)
[[ $sha =~ ^[0-9a-f]{40}$ ]]
release="$live/releases/$sha"
old=$(readlink -f "$live/current")
[[ -d $old && $old == "$live/"* ]]
[[ $old != "$release" ]] || exit 0
if [[ -f /etc/studio/paused ]]; then exit 0; fi
if [[ -f /run/studio-failed && $(cat /run/studio-failed) == "$sha" ]] &&
   [[ $(find /run/studio-failed -mmin -15) ]]; then exit 0; fi
echo "$sha" >/run/studio-failed
echo "Building $sha"
as_builder git -C source fetch --no-tags --depth=1 "$repo" refs/heads/main
[[ $(as_builder git -C source rev-parse FETCH_HEAD) == "$sha" ]]
as_builder git -C source checkout --detach "$sha"
systemd-run --quiet --collect --wait --pipe --unit=studio-build-job \
  --uid=studio_build --working-directory="$base/source" \
  -p EnvironmentFile=/etc/studio/build.env -p ProtectSystem=strict \
  -p ReadWritePaths="$base" -p PrivateTmp=true -p ProtectHome=true \
  -p NoNewPrivileges=true -p MemoryMax=2400M -p CPUQuota=145% \
  -p RuntimeMaxSec=900 -p KillMode=control-group \
  --setenv=HOME="$base" --setenv=CI=true \
  --setenv=PATH="$base/tools/node_modules/.bin:/usr/bin:/bin" \
  /bin/bash -ec '
    npm ci --prefer-offline --no-audit --no-fund --ignore-scripts
    node_modules/.bin/tsc --noEmit
    node --experimental-strip-types --test scripts/test-telegram-delivery.mjs scripts/test-media-title.mjs
    npm run build
  '
as_builder test -s source/.output/server/index.mjs
as_builder test -d source/.output/public/assets
[[ $(tip) == "$sha" ]] || exit 0
stage=$(mktemp -d "$live/releases/.build-XXXXXXXX")
as_builder tar -C source/.output -cf - . | tar -C "$stage" --no-same-owner -xf -
if find "$stage" -type l -print -quit | grep -q .; then
  echo 'Unexpected symlink in production bundle' >&2
  exit 1
fi
chmod -R u=rwX,go=rX "$stage"
if [[ -e "$release" ]]; then mv "$release" "$stage.previous"; fi
mv "$stage" "$release"
probe() {
  local port=$1
  for i in {1..20}; do
    if curl --max-time 4 -fsS -o /dev/null "http://127.0.0.1:$port/en" 2>/dev/null; then
      curl --max-time 12 -fsS -o /dev/null "http://127.0.0.1:$port/api/content" &&
      curl --max-time 12 -fsS -o /dev/null "http://127.0.0.1:$port/fa" &&
      [[ $(curl -sS --max-time 6 -o /dev/null -w '%{http_code}' "http://127.0.0.1:$port/api/private-content") == 401 ]] && return 0
    fi
    sleep 1
  done
  return 1
}
systemd-run --quiet --collect --unit=studio-probe --uid=studio \
  --working-directory="$release" -p RuntimeMaxSec=120 -p NoNewPrivileges=true \
  -p ProtectSystem=strict -p ProtectHome=true -p PrivateTmp=true \
  -p EnvironmentFile=/etc/studio/db.env --setenv=NODE_ENV=production \
  --setenv=NITRO_HOST=127.0.0.1 --setenv=NITRO_PORT=3301 /usr/bin/node server/index.mjs
trap 'systemctl stop studio-probe.service || true' EXIT
probe 3301
systemctl stop studio-probe.service
trap - EXIT
[[ ! -e /etc/studio/paused && $(tip) == "$sha" ]] || exit 0
activate() {
  ln -sfn "$1" "$live/current.next" && mv -Tf "$live/current.next" "$live/current" &&
    systemctl restart studio && probe 3300
}
ln -sfn "$old" "$live/previous"
if ! activate "$release"; then
  echo "Health check failed. Restoring $old" >&2
  activate "$old"
  exit 1
fi
echo "Live $sha"
truncate -s0 /run/studio-failed
# Retain the active and previous releases, plus recently deployed versions.
python3 - <<'PY'
from pathlib import Path
import re, shutil
base = Path('/srv/studio')
keep = {(base / n).resolve() for n in ('current', 'previous')}
releases = sorted((base / 'releases').iterdir(), key=lambda p:p.stat().st_ctime, reverse=True)
for p in releases[4:]:
    if p not in keep and not p.is_symlink() and re.fullmatch(r'[0-9a-f]{40}|\.build-\w+(\.previous)?', p.name):
        shutil.rmtree(p)
PY
