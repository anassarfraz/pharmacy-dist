#!/usr/bin/env bash
# ==============================================================================
# PharmaCare POS - 1-Click Update Script (.sh)
# Pulls latest pre-built release files from the build repository cleanly
# (handles orphan force-pushes without merge conflicts) and reloads PM2.
# ==============================================================================
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PROJECT_DIR="$(cd "$SCRIPT_DIR/.." && pwd)"
BUILD_REPO_URL="${PHARMACARE_DIST_REPO:-https://github.com/anassarfraz/pharmacy-dist.git}"

cd "$PROJECT_DIR"
echo "================================================================"
echo "  PharmaCare POS - 1-Click System Updater"
echo "================================================================"

# Backup local .env before reset
ENV_BACKUP=""
if [ -f "$PROJECT_DIR/.env" ]; then
  ENV_BACKUP="$(mktemp)"
  cp "$PROJECT_DIR/.env" "$ENV_BACKUP"
fi

echo "[1/3] Fetching latest build files..."
if [ -f "$PROJECT_DIR/server.js" ] && [ ! -d "$PROJECT_DIR/src" ]; then
  # Pre-built standalone repo (pharmacy-dist) uses orphan clean releases
  git fetch origin main || git fetch "$BUILD_REPO_URL" main
  git reset --hard FETCH_HEAD
else
  # Full source repository
  git fetch origin main
  git pull --ff-only origin main || git pull origin main
  npm install --prefer-offline
  npm run build
fi

# Restore local .env
if [ -n "$ENV_BACKUP" ] && [ -f "$ENV_BACKUP" ]; then
  mv -f "$ENV_BACKUP" "$PROJECT_DIR/.env"
fi

echo "[2/3] Reloading PM2 process..."
pm2 reload all || pm2 restart all || pm2 start "$PROJECT_DIR/ecosystem.config.js" --update-env
echo "[3/3] Saving PM2 state..."
pm2 save --force

echo ""
echo "================================================================"
echo "  SUCCESS: PharmaCare POS updated & running!"
echo "================================================================"
