<#
.SYNOPSIS
    Automated Master Installer for PharmaCare POS on Client Windows Computers.
.DESCRIPTION
    Installs Node.js, MongoDB (Service), Git, Caddy, and PM2.
    Smart Idempotent Engine: Skips already-installed dependencies & services.
    Clones/Updates PharmaCare into C:\PharmaCare, sets up store licensing,
    configures local custom domain (http://pharmacy.local), and sets up Windows auto-start on boot.
.EXAMPLE
    powershell -ExecutionPolicy Bypass -File install-pharmacare.ps1
#>

[CmdletBinding()]
param(
    [string]$InstallDir = "C:\PharmaCare",
    [string]$StoreName = "",
    [string]$StoreCode = "",
    [string]$AdminEmail = "",
    [string]$AdminPassword = "",
    [string]$GitRepoUrl = "https://github.com/anassarfraz/pharmacy-dist.git",
    [switch]$AutoCleanup = $true
)

$ErrorActionPreference = "Stop"

function Write-Header {
    param([string]$Text)
    Write-Host ""
    Write-Host "================================================================" -ForegroundColor Cyan
    Write-Host "  🏥 $Text" -ForegroundColor White
    Write-Host "================================================================" -ForegroundColor Cyan
    Write-Host ""
}

function Write-Step {
    param([string]$StepNum, [string]$Text)
    Write-Host "[$StepNum] $Text..." -ForegroundColor Yellow
}

function Write-Success {
    param([string]$Text)
    Write-Host "  ✅ $Text" -ForegroundColor Green
}

function Write-Skip {
    param([string]$Text)
    Write-Host "  ⚡ [SKIPPED] $Text" -ForegroundColor Gray
}

function Write-WarningMsg {
    param([string]$Text)
    Write-Host "  ⚠️  $Text" -ForegroundColor DarkYellow
}

Clear-Host
Write-Header "PHARMACARE POS - SMART CLIENT DEPLOYMENT WIZARD"

# Check for existing installation
$hasExisting = (Test-Path (Join-Path $InstallDir 'server.js')) -or (Test-Path (Join-Path $InstallDir '.env'))
if ($hasExisting) {
    Write-Host "  📌 Existing PharmaCare installation detected at $InstallDir" -ForegroundColor Yellow
    Write-Host "  Existing data and configuration will be preserved." -ForegroundColor White
    Write-Host ""
}

# 1. Gather Store & Admin Information if not passed as arguments
if ([string]::IsNullOrWhiteSpace($StoreName)) {
    $StoreName = Read-Host "Enter Pharmacy / Store Name (e.g. Al-Madina Pharmacy)"
    if ([string]::IsNullOrWhiteSpace($StoreName)) { $StoreName = "Main Pharmacy" }
}

if ([string]::IsNullOrWhiteSpace($StoreCode)) {
    $randomCode = "STR-" + (Get-Random -Minimum 1000 -Maximum 9999)
    $inputCode = Read-Host "Enter Unique Store ID for Offline Licensing (Press Enter for '$randomCode')"
    $StoreCode = if ([string]::IsNullOrWhiteSpace($inputCode)) { $randomCode } else { $inputCode.ToUpper() }
} else {
    $StoreCode = $StoreCode.ToUpper()
}

if ([string]::IsNullOrWhiteSpace($AdminEmail)) {
    $AdminEmail = Read-Host "Enter Store Admin Email (e.g. admin@pharmacy.com)"
    if ([string]::IsNullOrWhiteSpace($AdminEmail)) { $AdminEmail = "admin@pharmacare.com" }
}

if ([string]::IsNullOrWhiteSpace($AdminPassword)) {
    $AdminPassword = Read-Host "Enter Store Admin Password (e.g. admin123)"
    if ([string]::IsNullOrWhiteSpace($AdminPassword)) { $AdminPassword = "admin123" }
}

Write-Host ""
Write-Host "  📋 Target Store Name     : $StoreName" -ForegroundColor White
Write-Host "  🔑 License Store ID Code : $StoreCode" -ForegroundColor Cyan
Write-Host "  👤 Admin Account         : $AdminEmail" -ForegroundColor White
Write-Host "  📁 Destination Path      : $InstallDir" -ForegroundColor White
Write-Host ""
Start-Sleep -Seconds 1

# 2. Check & Install Prerequisites (Smart Idempotent)
Write-Header "STEP 1: CHECKING PREREQUISITES (Node.js, MongoDB, Git, Caddy, PM2)"

# Check Git
Write-Step "1/5" "Checking Git"
if (Get-Command git -ErrorAction SilentlyContinue) {
    Write-Success "Git already installed: $(git --version)"
} else {
    Write-Host "  Installing Git..." -ForegroundColor Gray
    winget install --id Git.Git -e --source winget --accept-package-agreements --accept-source-agreements --silent
    $env:Path = [System.Environment]::GetEnvironmentVariable("Path","Machine") + ";" + [System.Environment]::GetEnvironmentVariable("Path","User")
    Write-Success "Git installed successfully"
}

# Check Node.js
Write-Step "2/5" "Checking Node.js Runtime"
if (Get-Command node -ErrorAction SilentlyContinue) {
    Write-Success "Node.js already installed: $(node -v)"
} else {
    Write-Host "  Installing Node.js LTS..." -ForegroundColor Gray
    winget install --id OpenJS.NodeJS.LTS -e --source winget --accept-package-agreements --accept-source-agreements --silent
    $env:Path = [System.Environment]::GetEnvironmentVariable("Path","Machine") + ";" + [System.Environment]::GetEnvironmentVariable("Path","User")
    Write-Success "Node.js installed successfully"
}

# Check MongoDB
Write-Step "3/5" "Checking MongoDB Database Service"
$mongoService = Get-Service -Name "*MongoDB*" -ErrorAction SilentlyContinue
$mongoPortActive = $false
try {
    $mongoPortActive = (Test-NetConnection -ComputerName "127.0.0.1" -Port 27017 -WarningAction SilentlyContinue).TcpTestSucceeded
} catch {}

if ($mongoService -or $mongoPortActive) {
    Write-Success "MongoDB is already installed and running on this machine."
    if ($mongoService -and $mongoService.Status -ne 'Running') {
        Start-Service -Name $mongoService.Name
        Set-Service -Name $mongoService.Name -StartupType Automatic
    }
} else {
    Write-Host "  Installing MongoDB Community Server as a Windows Service..." -ForegroundColor Gray
    winget install --id MongoDB.Server -e --source winget --accept-package-agreements --accept-source-agreements --silent
    Start-Sleep -Seconds 5
    $mongoService = Get-Service -Name "*MongoDB*" -ErrorAction SilentlyContinue
    if ($mongoService) {
        if ($mongoService.Status -ne 'Running') { Start-Service -Name $mongoService.Name }
        Set-Service -Name $mongoService.Name -StartupType Automatic
        Write-Success "MongoDB Windows Service installed and running."
    }
}

# Check Caddy
Write-Step "4/5" "Checking Caddy Reverse Proxy"
if (Get-Command caddy -ErrorAction SilentlyContinue) {
    Write-Success "Caddy Reverse Proxy is already installed."
} else {
    Write-Host "  Installing Caddy..." -ForegroundColor Gray
    winget install --id CaddyServer.Caddy -e --source winget --accept-package-agreements --accept-source-agreements --silent
    $env:Path = [System.Environment]::GetEnvironmentVariable("Path","Machine") + ";" + [System.Environment]::GetEnvironmentVariable("Path","User")
    Write-Success "Caddy installed successfully"
}

# Check PM2
Write-Step "5/5" "Checking PM2 Process Manager"
if (Get-Command pm2 -ErrorAction SilentlyContinue) {
    Write-Success "PM2 Process Manager is already installed."
} else {
    Write-Host "  Installing PM2 globally via npm..." -ForegroundColor Gray
    npm install -g pm2 --silent
    $env:Path = [System.Environment]::GetEnvironmentVariable("Path","Machine") + ";" + [System.Environment]::GetEnvironmentVariable("Path","User")
    Write-Success "PM2 installed successfully"
}

# 3. Setup / Update Project Repository at Destination
Write-Header "STEP 2: DEPLOYING / UPDATING SOFTWARE FILES"

if (-not (Test-Path $InstallDir)) {
    New-Item -ItemType Directory -Path $InstallDir -Force | Out-Null
}

$currentScriptDir = $PSScriptRoot
$sourceRoot = Split-Path -Parent $currentScriptDir

if (Test-Path (Join-Path $sourceRoot "server.js")) {
    Write-Step "1/3" "Deploying standalone files to $InstallDir"
    Copy-Item -Path "$sourceRoot\*" -Destination $InstallDir -Recurse -Force
} elseif (Test-Path (Join-Path $InstallDir ".git")) {
    Write-Step "1/3" "Updating existing repository at $InstallDir (git pull)"
    Set-Location $InstallDir
    git pull origin main
} else {
    Write-Step "1/3" "Cloning repository from $GitRepoUrl to $InstallDir"
    git clone $GitRepoUrl $InstallDir
}

Set-Location $InstallDir
Write-Success "Software files placed in $InstallDir"

# 4. Generate Production Environment (.env) if missing
Write-Step "2/3" "Checking production environment variables (.env)"
$envFilePath = Join-Path $InstallDir ".env"
$MongoPass = 'PharmaCare_Secret_DB_2026!#'

if (-not (Test-Path $envFilePath)) {
    $randomAuthSecret = [System.Convert]::ToBase64String((1..32 | ForEach-Object { Get-Random -Minimum 0 -Maximum 256 }))
    $escapedPass = [System.Uri]::EscapeDataString($MongoPass)
    $mongoUri = "mongodb://127.0.0.1:27017/pharmacy"

    $envContent = @"
NODE_ENV=production
PORT=3000
MONGODB_URI=$mongoUri
NEXTAUTH_SECRET=$randomAuthSecret
NEXTAUTH_URL=http://localhost:3000
PHARMACARE_LICENSE_SALT=PHARMACARE_SECRET_MASTER_SALT_2026
NEXT_PUBLIC_APP_URL=http://localhost:3000
"@
    Set-Content -Path $envFilePath -Value $envContent -Force
    Write-Success "Generated new production .env file"
} else {
    Write-Success "Existing .env file preserved"
}

# Ensure Caddyfile exists in project root
$caddyContent = @"
pharmacy.local, pos.local, localhost:80 {
    reverse_proxy localhost:3000
}
"@
Set-Content -Path (Join-Path $InstallDir "Caddyfile") -Value $caddyContent -Force

# 5. Configure Local Domain Mapping in hosts file
$hostsFile = Join-Path $env:windir "System32\drivers\etc\hosts"
$hostsContent = Get-Content $hostsFile -Raw -ErrorAction SilentlyContinue
if ($hostsContent -notmatch 'pharmacy\.local') {
    Add-Content -Path $hostsFile -Value ("`r`n127.0.0.1 pharmacy.local pos.local") -Force
    Write-Success "Configured http://pharmacy.local in Windows hosts file"
} else {
    Write-Success "Local domain mappings already present in hosts file"
}

# 6. Initialize Store & Offline License
Write-Header "STEP 3: VERIFYING STORE & TRIAL LICENSE"

node -e "
const mongoose = require('mongoose');
const crypto = require('crypto');
require('dotenv').config({ path: '$InstallDir\\.env' });
const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/pharmacy';
const salt = process.env.PHARMACARE_LICENSE_SALT || 'PHARMACARE_SECRET_MASTER_SALT_2026';

async function init() {
  try {
    await mongoose.connect(uri);
    const db = mongoose.connection.db;
    const storeCode = '$StoreCode';
    const storeName = '$StoreName';
    let store = await db.collection('stores').findOne({ storeCode });
    if (!store) {
      const ins = await db.collection('stores').insertOne({
        storeName,
        storeCode,
        phone: '',
        email: '$AdminEmail',
        address: '',
        currency: 'PKR',
        currencySymbol: 'Rs',
        isActive: true,
        createdAt: new Date(),
        updatedAt: new Date()
      });
      store = { _id: ins.insertedId };
    }
    let lic = await db.collection('licenses').findOne({ store: store._id });
    if (!lic || lic.status !== 'active') {
      const trialExp = new Date(Date.now() + 30*24*60*60*1000);
      const yy = String(trialExp.getUTCFullYear()).slice(-2);
      const mm = String(trialExp.getUTCMonth() + 1).padStart(2, '0');
      const dd = String(trialExp.getUTCDate()).padStart(2, '0');
      const dateStr = yy + mm + dd;
      const raw = storeCode + dateStr + salt;
      const sig = crypto.createHash('sha256').update(raw).digest('hex').substring(0, 4).toUpperCase();
      const code = storeCode + '-' + dateStr + '-' + sig;
      await db.collection('licenses').updateOne(
        { store: store._id },
        { `$set: { store: store._id, storeCode, validUntil: trialExp, activationCode: code, signature: sig, status: 'active', lastRecordedTimestamp: new Date(), activatedAt: new Date() } },
        { upsert: true }
      );
    }
    await mongoose.disconnect();
  } catch(e) {
    console.error(e.message);
  }
}
init();
"
Write-Success "Store '$StoreName' [$StoreCode] verified and active"

# 7. Configure Windows Firewall
Write-Header "STEP 4: CONFIGURING WINDOWS FIREWALL & NETWORKING"

try {
    $fw80 = Get-NetFirewallRule -DisplayName "PharmaCare Web (Port 80)" -ErrorAction SilentlyContinue
    if (-not $fw80) {
        New-NetFirewallRule -DisplayName "PharmaCare Web (Port 80)" -Direction Inbound -LocalPort 80 -Protocol TCP -Action Allow -ErrorAction SilentlyContinue | Out-Null
    }
    $fw3000 = Get-NetFirewallRule -DisplayName "PharmaCare App (Port 3000)" -ErrorAction SilentlyContinue
    if (-not $fw3000) {
        New-NetFirewallRule -DisplayName "PharmaCare App (Port 3000)" -Direction Inbound -LocalPort 3000 -Protocol TCP -Action Allow -ErrorAction SilentlyContinue | Out-Null
    }
    Write-Success "Firewall rules enabled for Port 80 and Port 3000"
} catch {
    Write-WarningMsg "Firewall rules could not be set automatically."
}

# 8. Configure Auto-Start on Windows Boot
Write-Header "STEP 5: CONFIGURING AUTOMATIC STARTUP ON BOOT"

try {
    cmd /c "pm2 reload all 2>nul || pm2 restart all 2>nul || pm2 start ecosystem.config.js"
    cmd /c "pm2 save"
    Write-Success "PM2 background services active and saved"
} catch {
    Write-WarningMsg "PM2 service save notice; configuring Windows Startup shortcut as fallback."
}

# Add batch launcher to Windows Startup folder as guaranteed startup mechanism
$startupFolder = [System.Environment]::GetFolderPath('Startup')
$startupVbsPath = Join-Path $startupFolder "Start-PharmaCare-Background.vbs"

$vbsContent = @"
Set WshShell = CreateObject("WScript.Shell")
WshShell.Run "cmd /c cd /d $InstallDir && (pm2 resurrect || pm2 start ecosystem.config.js || node server.js)", 0, False
"@
Set-Content -Path $startupVbsPath -Value $vbsContent -Force
Write-Success "Silent Windows Boot auto-start configured in Startup folder"

# 9. Create Desktop Shortcuts & Info File
$desktopPath = [System.Environment]::GetFolderPath('Desktop')
$wscriptShell = New-Object -ComObject WScript.Shell

$appShortcut = $wscriptShell.CreateShortcut((Join-Path $desktopPath "PharmaCare POS.lnk"))
$appShortcut.TargetPath = "http://pharmacy.local"
$appShortcut.Description = "Open PharmaCare POS & Pharmacy Management"
$appShortcut.Save()

$updateShortcut = $wscriptShell.CreateShortcut((Join-Path $desktopPath "Update PharmaCare.lnk"))
$updateShortcut.TargetPath = (Join-Path $InstallDir "deploy\update-pharmacare.bat")
$updateShortcut.WorkingDirectory = $InstallDir
$updateShortcut.Description = "1-Click Software Updates"
$updateShortcut.Save()

$summaryTxt = @"
================================================================
  🏥 PHARMACARE POS - STORE & LICENSE DEPLOYMENT INFO
================================================================

Store Name      : $StoreName
Store Unique ID : $StoreCode (Save this in your Google Sheet!)
Admin Login     : $AdminEmail / $AdminPassword
Local Web URL   : http://pharmacy.local
Mobile POS URL  : http://pharmacy.local/pos

----------------------------------------------------------------
GOOGLE SHEETS SUBSCRIPTION RENEWAL FORMULA:
=GENERATE_PHARMA_KEY("$StoreCode", expiryDate)
================================================================
"@
Set-Content -Path (Join-Path $desktopPath "PharmaCare-Store-Info.txt") -Value $summaryTxt -Force
Write-Success "Desktop shortcuts and PharmaCare-Store-Info.txt created on Desktop"

# 10. Final Completion Message & Launch
Write-Header "🎉 SETUP COMPLETED SUCCESSFULLY!"
Write-Host "  🏥 Store Name     : $StoreName" -ForegroundColor White
Write-Host "  🔑 Store ID Code  : $StoreCode" -ForegroundColor Green
Write-Host "  👤 Admin Account  : $AdminEmail / $AdminPassword" -ForegroundColor White
Write-Host "  🌐 Web Access     : http://pharmacy.local" -ForegroundColor Green
Write-Host "  📱 Mobile POS     : http://pharmacy.local/pos" -ForegroundColor Green
Write-Host "  🔄 Boot Auto-Start: Active (Runs silently on PC start)" -ForegroundColor Green
Write-Host ""
Write-Host "  Opening PharmaCare POS in your default browser..." -ForegroundColor Cyan
Start-Process "http://pharmacy.local"
Write-Host ""
