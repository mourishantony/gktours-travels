#!/usr/bin/env bash
# Backs up the live database and uploaded images, keeping the last 14 days.
# Runs nightly from the gk user's crontab (see DEPLOY.md):
#   0 2 * * * bash /srv/gk/app/scripts/server/backup.sh >> /srv/gk/backups/backup.log 2>&1
set -euo pipefail

ROOT="${GK_ROOT:-/srv/gk}"
DEST="$ROOT/backups"
STAMP="$(date +%F-%H%M)"

mkdir -p "$DEST"
cd "$ROOT"   # gk can't read the caller's home folder; find needs a readable working directory
# .backup takes a consistent copy even while the site is writing to the database.
sqlite3 "$ROOT/data/gk.db" ".backup '$DEST/gk-$STAMP.db'"
tar -czf "$DEST/uploads-$STAMP.tar.gz" -C "$ROOT" uploads
find "$DEST" -type f \( -name 'gk-*.db' -o -name 'uploads-*.tar.gz' \) -mtime +14 -delete

echo "$(date '+%F %T') backup ok: gk-$STAMP.db, uploads-$STAMP.tar.gz"
