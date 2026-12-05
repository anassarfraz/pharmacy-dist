#!/usr/bin/env bash
# ==============================================================================
# PharmaCare POS - 1-Click Installer, PM2 Runner & Auto-Startup Generator
# Installs Git, Node.js, MongoDB, and PM2 (if missing), builds if needed,
# starts the app with PM2, saves PM2 state, and creates deploy/startup-pm2.sh
# so the project automatically restarts from saved PM2 settings on reboot.
# ==============================================================================
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PROJECT_DIR="$(cd "$SCRIPT_DIR/.." && pwd)"
STARTUP_SCRIPT="$SCRIPT_DIR/startup-pm2.sh"

echo "================================================================"
echo "  PharmaCare POS - Setup Prerequisites & PM2 Auto-Start"
echo "================================================================"
echo "  Project Dir: $PROJECT_DIR"
echo ""

OS_NAME="$(uname -s 2>/dev/null || echo Unknown)"
IS_WINDOWS=false
case "$OS_NAME" in
  MINGW*|MSYS*|CYGWIN*) IS_WINDOWS=true ;;
esac

run_sudo() {
  if [ "${EUID:-$(id -u)}" -ne 0 ] && command -v sudo >/dev/null 2>&1; then
    sudo "$@"
  else
    "$@"
  fi
}

# ------------------------------------------------------------------------------
# 1. Install Git
# ------------------------------------------------------------------------------
echo "[1/6] Checking Git..."
if command -v git >/dev/null 2>&1; then
  echo "  [OK] Git already installed: $(git --version)"
else
  echo "  Installing Git..."
  if [ "$IS_WINDOWS" = true ] && command -v winget >/dev/null 2>&1; then
    winget install --id Git.Git -e --source winget --accept-package-agreements --accept-source-agreements --silent
  elif command -v apt-get >/dev/null 2>&1; then
    run_sudo apt-get update -y && run_sudo apt-get install -y git curl ca-certificates
  elif command -v dnf >/dev/null 2>&1; then
    run_sudo dnf install -y git curl
  elif command -v brew >/dev/null 2>&1; then
    brew install git
  else
    echo "  [ERROR] Unsupported package manager. Please install Git manually." >&2
    exit 1
  fi
fi

# ------------------------------------------------------------------------------
# 2. Install Node.js & npm (v20+ LTS)
# ------------------------------------------------------------------------------
echo "[2/6] Checking Node.js & npm..."
if command -v node >/dev/null 2>&1 && command -v npm >/dev/null 2>&1; then
  echo "  [OK] Node.js already installed: $(node -v) | npm $(npm -v)"
else
  echo "  Installing Node.js LTS..."
  if [ "$IS_WINDOWS" = true ] && command -v winget >/dev/null 2>&1; then
    winget install --id OpenJS.NodeJS.LTS -e --source winget --accept-package-agreements --accept-source-agreements --silent
  elif command -v apt-get >/dev/null 2>&1; then
    curl -fsSL https://deb.nodesource.com/setup_20.x | run_sudo bash -
    run_sudo apt-get install -y nodejs
  elif command -v dnf >/dev/null 2>&1; then
    curl -fsSL https://rpm.nodesource.com/setup_20.x | run_sudo bash -
    run_sudo dnf install -y nodejs
  elif command -v brew >/dev/null 2>&1; then
    brew install node@20
  else
    echo "  [ERROR] Please install Node.js 20 LTS manually." >&2
    exit 1
  fi
fi

# ------------------------------------------------------------------------------
# 3. Install & Start MongoDB
# ------------------------------------------------------------------------------
echo "[3/6] Checking MongoDB..."
MONGO_OK=false
if command -v mongod >/dev/null 2>&1; then
  MONGO_OK=true
elif (echo >/dev/tcp/127.0.0.1/27017) >/dev/null 2>&1; then
  MONGO_OK=true
fi

if [ "$MONGO_OK" = true ]; then
  echo "  [OK] MongoDB already available."
else
  echo "  Installing MongoDB Community Server..."
  if [ "$IS_WINDOWS" = true ] && command -v winget >/dev/null 2>&1; then
    winget install --id MongoDB.Server -e --source winget --accept-package-agreements --accept-source-agreements --silent
  elif command -v apt-get >/dev/null 2>&1; then
    run_sudo apt-get install -y gnupg curl
    curl -fsSL https://www.mongodb.org/static/pgp/server-7.0.asc | run_sudo gpg -o /usr/share/keyrings/mongodb-server-7.0.gpg --dearmor --yes
    CODENAME="$(. /etc/os-release && echo "${VERSION_CODENAME:-jammy}")"
    echo "deb [ arch=amd64,arm64 signed-by=/usr/share/keyrings/mongodb-server-7.0.gpg ] https://repo.mongodb.org/apt/ubuntu $CODENAME/mongodb-org/7.0 multiverse" | run_sudo tee /etc/apt/sources.list.d/mongodb-org-7.0.list >/dev/null
    run_sudo apt-get update -y && run_sudo apt-get install -y mongodb-org
  elif command -v brew >/dev/null 2>&1; then
    brew tap mongodb/brew && brew install mongodb-community
  else
    echo "  [WARN] Could not auto-install MongoDB on this distro. Ensure MongoDB runs on port 27017."
  fi
fi

# Ensure MongoDB service is enabled and running
if command -v systemctl >/dev/null 2>&1 && systemctl list-unit-files 2>/dev/null | grep -q mongod; then
  run_sudo systemctl enable mongod >/dev/null 2>&1 || true
  run_sudo systemctl start mongod >/dev/null 2>&1 || true
  echo "  [OK] mongod systemd service enabled & started."
fi

# ------------------------------------------------------------------------------
# 4. Install PM2 Process Manager
# ------------------------------------------------------------------------------
echo "[4/6] Checking PM2..."
if command -v pm2 >/dev/null 2>&1; then
  echo "  [OK] PM2 already installed: $(pm2 -v)"
else
  echo "  Installing PM2 globally via npm..."
  npm install -g pm2
  echo "  [OK] PM2 installed: $(pm2 -v)"
fi

# ------------------------------------------------------------------------------
# 5. Prepare App (.env, dependencies, build if source repo)
# ------------------------------------------------------------------------------
echo "[5/6] Preparing PharmaCare application..."
cd "$PROJECT_DIR"

if [ ! -f "$PROJECT_DIR/.env" ]; then
  echo "  Creating default .env..."
  AUTH_SECRET="$(node -e "console.log(require('crypto').randomBytes(32).toString('hex'))")"
  cat > "$PROJECT_DIR/.env" <<EOF
MONGODB_URI=mongodb://127.0.0.1:27017/pharmacy
NEXTAUTH_SECRET=$AUTH_SECRET
NEXTAUTH_URL=http://localhost:3000
NEXT_PUBLIC_APP_URL=http://localhost:3000
PHARMACARE_LICENSE_SALT=PHARMACARE_SECRET_MASTER_SALT_2026
PORT=3000
HOSTNAME=0.0.0.0
NODE_ENV=production
DEMO_MODE=false
EOF
  echo "  [OK] Created .env"
fi

# Source repo vs pre-built standalone
if [ -f "$PROJECT_DIR/package.json" ] && [ -d "$PROJECT_DIR/src" ]; then
  if [ ! -d "$PROJECT_DIR/node_modules" ]; then
    echo "  Installing npm packages..."
    npm install --prefer-offline
  fi
  if [ ! -f "$PROJECT_DIR/.next/standalone/server.js" ]; then
    echo "  Building production standalone bundle..."
    npm run build
  else
    echo "  [OK] Production bundle already built (.next/standalone/server.js)"
  fi
fi

# ------------------------------------------------------------------------------
# 6. Seed 1 Super Admin Only (if none exists in MongoDB)
# ------------------------------------------------------------------------------
echo "[6/7] Ensuring Super Admin account in MongoDB..."
SA_EMAIL="${SUPERADMIN_EMAIL:-superadmin@pharmacare.com}"
SA_PASS="${SUPERADMIN_PASSWORD:-superadmin123}"
if [ -t 0 ] && [ -z "${SUPERADMIN_EMAIL:-}" ]; then
  read -r -p "  Enter Super Admin Email [superadmin@pharmacare.com]: " INPUT_SA_EMAIL || true
  if [ -n "${INPUT_SA_EMAIL:-}" ]; then SA_EMAIL="$INPUT_SA_EMAIL"; fi
  read -r -p "  Enter Super Admin Password [superadmin123]: " INPUT_SA_PASS || true
  if [ -n "${INPUT_SA_PASS:-}" ]; then SA_PASS="$INPUT_SA_PASS"; fi
fi

SUPERADMIN_EMAIL="$SA_EMAIL" SUPERADMIN_PASSWORD="$SA_PASS" node -e "
const fs = require('fs');
const path = require('path');
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const envPath = path.join(process.cwd(), '.env');
if (fs.existsSync(envPath)) {
  for (const line of fs.readFileSync(envPath, 'utf8').split(/\r?\n/)) {
    const m = line.match(/^\s*([^#=]+?)\s*=\s*(.*)\s*$/);
    if (m && !process.env[m[1]]) process.env[m[1]] = m[2];
  }
}
const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/pharmacy';
(async () => {
  try {
    await mongoose.connect(uri);
    const users = mongoose.connection.db.collection('users');
    const existing = await users.findOne({ role: 'superadmin' });
    if (!existing) {
      await users.insertOne({
        name: 'Super Administrator',
        email: (process.env.SUPERADMIN_EMAIL || 'superadmin@pharmacare.com').toLowerCase().trim(),
        password: bcrypt.hashSync(process.env.SUPERADMIN_PASSWORD || 'superadmin123', 10),
        role: 'superadmin',
        isActive: true,
        createdAt: new Date(),
        updatedAt: new Date()
      });
      console.log('  [OK] Super Admin created:', process.env.SUPERADMIN_EMAIL);
    } else {
      console.log('  [OK] Super Admin already exists:', existing.email);
    }
    await mongoose.disconnect();
  } catch (e) {
    console.warn('  [WARN] Could not seed Super Admin yet:', e.message);
  }
})();
"

# ------------------------------------------------------------------------------
# 7. Start with PM2, Save PM2 Dump, & Create Reboot Startup .sh
# ------------------------------------------------------------------------------
echo "[7/7] Starting PharmaCare POS under PM2 & saving settings..."
pm2 delete pharmacare-pos >/dev/null 2>&1 || true
pm2 start "$PROJECT_DIR/ecosystem.config.js" --update-env
pm2 save --force

# Generate standalone startup .sh script that restores saved PM2 state on reboot
NODE_BIN_DIR="$(dirname "$(command -v node)")"
cat > "$STARTUP_SCRIPT" <<EOF
#!/usr/bin/env bash
# Auto-generated by setup-and-run.sh — restores saved PM2 processes on system restart
export PATH="$NODE_BIN_DIR:\$PATH"

# Ensure MongoDB daemon is running (Linux systemd)
if command -v systemctl >/dev/null 2>&1 && systemctl list-unit-files 2>/dev/null | grep -q mongod; then
  systemctl start mongod >/dev/null 2>&1 || sudo -n systemctl start mongod >/dev/null 2>&1 || true
fi

cd "$PROJECT_DIR"
pm2 resurrect || pm2 start "$PROJECT_DIR/ecosystem.config.js" --update-env
EOF
chmod +x "$STARTUP_SCRIPT" "$SCRIPT_DIR/update-pharmacare.sh" 2>/dev/null || true

# Configure boot auto-start
if [ "$IS_WINDOWS" = false ]; then
  echo "  Registering startup hook for system reboot..."
  # 1) Register native PM2 systemd startup if possible non-interactively
  if command -v systemctl >/dev/null 2>&1; then
    STARTUP_CMD="$(pm2 startup systemd -u "${USER:-$(whoami)}" --hp "${HOME}" 2>/dev/null | grep -E "sudo .*pm2 startup|env PATH=" | tail -n 1 || true)"
    if [ -n "$STARTUP_CMD" ]; then
      eval "$STARTUP_CMD" >/dev/null 2>&1 || true
    fi
  fi
  # 2) Ensure cron @reboot runs startup-pm2.sh as fallback if crontab exists
  if command -v crontab >/dev/null 2>&1; then
    CRON_LINE="@reboot $STARTUP_SCRIPT >> $PROJECT_DIR/pm2-boot.log 2>&1"
    (crontab -l 2>/dev/null | grep -Fv "$STARTUP_SCRIPT"; echo "$CRON_LINE") | crontab - || true
  fi
fi

echo ""
echo "================================================================"
echo "  SUCCESS: PharmaCare POS is running with PM2!"
echo "================================================================"
pm2 status
echo ""
echo "  - App URL        : http://localhost:3000"
echo "  - PM2 Saved File : ${HOME}/.pm2/dump.pm2"
echo "  - Startup Script : $STARTUP_SCRIPT"
echo "  - Updater Script : $SCRIPT_DIR/update-pharmacare.sh"
echo "================================================================"
