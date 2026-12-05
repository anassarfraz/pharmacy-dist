#!/usr/bin/env bash
# ==============================================================================
# PharmaCare POS - Boot Startup Script (.sh)
# Loads all saved PM2 processes from ~/.pm2/dump.pm2 on system restart so the
# project stays running automatically.
# ==============================================================================
set -e

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PROJECT_DIR="$(cd "$SCRIPT_DIR/.." && pwd)"

# Ensure node/npm/pm2 from standard locations or nvm are in PATH
export PATH="/usr/local/bin:/usr/bin:/bin:$HOME/.nvm/versions/node/$(ls -1 "$HOME/.nvm/versions/node" 2>/dev/null | tail -n 1)/bin:$PATH"

# Ensure MongoDB service is up before Node starts
if command -v systemctl >/dev/null 2>&1 && systemctl list-unit-files 2>/dev/null | grep -q mongod; then
  systemctl start mongod >/dev/null 2>&1 || sudo -n systemctl start mongod >/dev/null 2>&1 || true
fi

cd "$PROJECT_DIR"

# Restore saved PM2 state (fallback to ecosystem.config.js if dump doesn't exist yet)
if ! pm2 resurrect; then
  pm2 start "$PROJECT_DIR/ecosystem.config.js" --update-env
  pm2 save --force
fi
