#!/usr/bin/env bash
# Publishes the latest code from GitHub to the live site.
# Run on the server as the admin user (ubuntu):  bash /srv/gk/app/scripts/server/deploy.sh
# The site may show errors for the 1–3 minutes the build takes — update at a quiet time.
set -euo pipefail

APP="/srv/gk/app"
cd "$APP"   # gk can't read the caller's home folder
as_gk() { sudo -u gk -H bash -lc "cd '$APP' && $*"; }

echo "→ Backing up database and uploads"
sudo -u gk -H bash "$APP/scripts/server/backup.sh"

echo "→ Pulling latest code"
as_gk "git pull --ff-only"

echo "→ Installing packages"
as_gk "npm ci --no-audit --no-fund"

echo "→ Applying database migrations"
as_gk "npm run db:migrate"

echo "→ Building"
as_gk "NODE_OPTIONS=--max-old-space-size=${BUILD_MEMORY_MB:-3072} npm run build"

echo "→ Restarting"
sudo systemctl restart gk-tours
sleep 3
systemctl is-active --quiet gk-tours && echo "✓ Live" || { echo "✗ Service failed — check: journalctl -u gk-tours -n 50"; exit 1; }
