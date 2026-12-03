#!/bin/bash
# Daily blog publisher — moves 2 posts from _queue/ into content/posts/,
# rebuilds, and deploys to GitHub Pages + pushes source to main.
set -euo pipefail

export PATH="/usr/local/bin:/opt/homebrew/bin:/usr/bin:/bin:/usr/sbin:/sbin"
cd "$(dirname "$0")/.."
ROOT="$(pwd)"
QUEUE="$ROOT/_queue"
POSTS="$ROOT/content/posts"
ORIGIN="https://github.com/xiazibang-blip/medicinchina.git"
LOG="$ROOT/logs/publish.log"
mkdir -p "$ROOT/logs"

log() { echo "[$(date '+%F %T')] $*" >> "$LOG"; }

# Random 0–3h delay so the publish time varies naturally day to day.
DELAY=$((RANDOM % 10800))
log "start; sleeping ${DELAY}s"
sleep "$DELAY"

TODAY=$(date '+%F')
COUNT=0
for f in $(ls -1 "$QUEUE"/*.md 2>/dev/null | sort | head -2); do
  sed -i '' "s/^date:.*/date: \"$TODAY\"/" "$f"
  mv "$f" "$POSTS/"
  log "published $(basename "$f")"
  COUNT=$((COUNT+1))
done

if [ "$COUNT" -eq 0 ]; then
  log "queue empty — nothing to publish"
  exit 0
fi

log "building..."
npm run build >> "$LOG" 2>&1 || { log "BUILD FAILED"; exit 1; }

log "deploying to gh-pages..."
rm -rf /tmp/mic-pages && mkdir -p /tmp/mic-pages
cp -R out/. /tmp/mic-pages/
cd /tmp/mic-pages
touch .nojekyll
echo "medicinchina.com" > CNAME
git init -b gh-pages -q
git add -A
git commit -q -m "publish $TODAY"
git remote add origin "$ORIGIN"
git -c http.version=HTTP/1.1 push origin gh-pages --force >> "$LOG" 2>&1 || { log "GHPAGES PUSH FAILED"; exit 1; }

cd "$ROOT"
git add content/posts
git commit -q -m "publish $COUNT post(s) on $TODAY" || log "nothing to commit"
git -c http.version=HTTP/1.1 push origin main >> "$LOG" 2>&1 || log "MAIN PUSH FAILED (retry next run)"

log "done — published $COUNT post(s)"
