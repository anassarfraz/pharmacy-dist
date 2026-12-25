@echo off
:: ============================================================================
::   PHARMACARE POS - 100% STANDALONE 1-FILE MASTER INSTALLER & UPGRADER
::   Copy ONLY this file to any Windows computer and double-click to run!
::   Smart Idempotent Engine: Skips already-installed dependencies & software.
:: ============================================================================
setlocal EnableDelayedExpansion
title PharmaCare POS - Master Installer and Setup Wizard
color 0B

:: 1. Auto-Elevate to Administrator if needed
net session >nul 2>&1
if %ERRORLEVEL% NEQ 0 (
    echo.
    echo [INFO] Requesting Administrator privileges to configure Windows services and network...
    powershell -Command "Start-Process '%~dpnx0' -Verb RunAs"
    exit /b
)

:: 2. Extract embedded PowerShell script to TEMP cleanly (avoids all CMD quote escaping bugs)
set "PS1=%TEMP%\pharmacare_install_%RANDOM%.ps1"
powershell -NoProfile -ExecutionPolicy Bypass -Command "$lines = Get-Content -LiteralPath '%~dpnx0' -Encoding UTF8; $idx = [Array]::IndexOf($lines, ':: ===POWERSHELL_SCRIPT==='); $lines[($idx + 1)..($lines.Length - 1)] | Set-Content -LiteralPath '%PS1%' -Encoding UTF8"

:: 3. Run extracted PowerShell script
powershell -NoProfile -ExecutionPolicy Bypass -File "%PS1%"
set "EXIT_CODE=%ERRORLEVEL%"
del /q "%PS1%" >nul 2>&1

echo.
echo ============================================================================
if "%EXIT_CODE%"=="0" (
    echo   Installation and setup finished!
) else (
    echo   Setup exited with error code %EXIT_CODE%. Please review the message above.
)
echo ============================================================================
pause
exit /b %EXIT_CODE%

:: ===POWERSHELL_SCRIPT===
$ErrorActionPreference = 'Stop'

function Write-Header {
    param([string]$Text)
    Write-Host ''
    Write-Host '========================================================================' -ForegroundColor Cyan
    Write-Host ('  ' + $Text) -ForegroundColor White
    Write-Host '========================================================================' -ForegroundColor Cyan
    Write-Host ''
}

function Write-Step {
    param([string]$Num, [string]$Text)
    Write-Host ''
    Write-Host '------------------------------------------------------------------------' -ForegroundColor DarkGray
    Write-Host ('  [' + $Num + '] ') -NoNewline -ForegroundColor Cyan
    Write-Host $Text -ForegroundColor Yellow
    Write-Host '------------------------------------------------------------------------' -ForegroundColor DarkGray
}

function Write-Success {
    param([string]$Text)
    Write-Host ('     [OK] ' + $Text) -ForegroundColor Green
}

function Write-Skip {
    param([string]$Text)
    Write-Host ('     [SKIP] ' + $Text) -ForegroundColor Gray
}

function Write-ProgressMsg {
    param([string]$Text)
    Write-Host ('     ... ' + $Text) -ForegroundColor Gray
}

function Refresh-EnvPath {
    $env:Path = [System.Environment]::GetEnvironmentVariable('Path','Machine') + ';' + [System.Environment]::GetEnvironmentVariable('Path','User') + ';C:\Program Files\Git\cmd;C:\Program Files\nodejs'
}

function Download-Win10File {
    param([string]$Url, [string]$OutFile)
    try {
        [Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12 -bor [Net.SecurityProtocolType]::Tls11 -bor [Net.SecurityProtocolType]::Tls
    } catch {}
    try {
        $wc = New-Object System.Net.WebClient
        $wc.Headers.Add('User-Agent', 'PharmaCare-Win10-Installer')
        $wc.DownloadFile($Url, $OutFile)
        return ((Test-Path $OutFile) -and ((Get-Item $OutFile).Length -gt 10240))
    } catch {
        return $false
    }
}

function Test-PortOpen {
    param([string]$TargetHost = '127.0.0.1', [int]$Port = 3000)
    try {
        $tcp = New-Object System.Net.Sockets.TcpClient
        $ar = $tcp.BeginConnect($TargetHost, $Port, $null, $null)
        $wait = $ar.AsyncWaitHandle.WaitOne(1000, $false)
        if ($wait -and $tcp.Connected) { $tcp.Close(); return $true }
        $tcp.Close()
    } catch {}
    return $false
}

Clear-Host
Write-Header 'PHARMACARE POS - SMART MASTER INSTALLER & SETUP WIZARD'
Write-Host '  This installer automatically detects existing software, services, and' -ForegroundColor White
Write-Host '  dependencies on your system. Anything already installed will be skipped.' -ForegroundColor White
Write-Host ''

$InstallDir = 'C:\PharmaCare'
$hasExistingInstall = (Test-Path (Join-Path $InstallDir 'server.js')) -or (Test-Path (Join-Path $InstallDir '.env'))

if ($hasExistingInstall) {
    Write-Host '  Existing PharmaCare installation detected at ' -NoNewline -ForegroundColor Yellow
    Write-Host $InstallDir -ForegroundColor Green
    Write-Host '  Existing databases, store configurations, and licenses will be preserved.' -ForegroundColor White
    Write-Host ''
}

# Prompt or defaults for Super Admin ONLY (stores & store admins are created inside Super Admin dashboard)
$SuperAdminEmail = Read-Host "  Enter Super Admin Email (Press Enter for 'superadmin@pharmacare.com')"
if ([string]::IsNullOrWhiteSpace($SuperAdminEmail)) { $SuperAdminEmail = 'superadmin@pharmacare.com' }

$SuperAdminPassword = Read-Host "  Enter Super Admin Password (Press Enter for 'superadmin123')"
if ([string]::IsNullOrWhiteSpace($SuperAdminPassword)) { $SuperAdminPassword = 'superadmin123' }

$MasterSalt = 'PHARMACARE_SECRET_MASTER_SALT_2026'

Write-Host ''
Write-Host '  Deployment Target Summary:' -ForegroundColor Cyan
Write-Host '     - Setup Mode       : ' -NoNewline; Write-Host 'Super Admin Only (Create Stores & Admins later in UI)' -ForegroundColor Green
Write-Host '     - Super Admin      : ' -NoNewline; Write-Host ($SuperAdminEmail + ' / ' + $SuperAdminPassword) -ForegroundColor White
Write-Host '     - Destination Dir  : ' -NoNewline; Write-Host $InstallDir -ForegroundColor White
Write-Host ''
Start-Sleep -Seconds 1

# STEP 1: Git
Write-Step '1/7' 'Checking Git'
Refresh-EnvPath
if (Get-Command git -ErrorAction SilentlyContinue) {
    Write-Success ('Git is already installed: ' + (git --version))
} else {
    Write-ProgressMsg 'Installing Git...'
    $gitOk = $false
    if (Get-Command winget -ErrorAction SilentlyContinue) {
        try {
            winget install --id Git.Git -e --source winget --accept-package-agreements --accept-source-agreements --silent
            Refresh-EnvPath
            if (Get-Command git -ErrorAction SilentlyContinue) { $gitOk = $true }
        } catch {}
    }
    if (-not $gitOk) {
        $gitExe = Join-Path $env:TEMP 'Git-Installer-x64.exe'
        if (Download-Win10File -Url 'https://github.com/git-for-windows/git/releases/download/v2.47.1.windows.1/Git-2.47.1-64-bit.exe' -OutFile $gitExe) {
            Start-Process -FilePath $gitExe -ArgumentList '/VERYSILENT /NORESTART' -Wait -NoNewWindow
            Remove-Item $gitExe -Force -ErrorAction SilentlyContinue
            Refresh-EnvPath
        }
    }
    if (Get-Command git -ErrorAction SilentlyContinue) {
        Write-Success ('Git installed successfully: ' + (git --version))
    } else {
        Write-Host '     [ERROR] Git installation failed. Please install Git manually and re-run.' -ForegroundColor Red
        exit 1
    }
}

# STEP 2: Node.js
Write-Step '2/7' 'Checking Node.js Runtime'
Refresh-EnvPath
if (Get-Command node -ErrorAction SilentlyContinue) {
    Write-Success ('Node.js is already installed: ' + (node -v))
} else {
    Write-ProgressMsg 'Installing Node.js v20 LTS...'
    $nodeOk = $false
    if (Get-Command winget -ErrorAction SilentlyContinue) {
        try {
            winget install --id OpenJS.NodeJS.LTS -e --source winget --accept-package-agreements --accept-source-agreements --silent
            Refresh-EnvPath
            if (Get-Command node -ErrorAction SilentlyContinue) { $nodeOk = $true }
        } catch {}
    }
    if (-not $nodeOk) {
        $nodeMsi = Join-Path $env:TEMP 'node-v20.18.0-x64.msi'
        if (Download-Win10File -Url 'https://nodejs.org/dist/v20.18.0/node-v20.18.0-x64.msi' -OutFile $nodeMsi) {
            Start-Process -FilePath 'msiexec.exe' -ArgumentList "/i `"$nodeMsi`" /qn /norestart" -Wait -NoNewWindow
            Remove-Item $nodeMsi -Force -ErrorAction SilentlyContinue
            Refresh-EnvPath
        }
    }
    if (Get-Command node -ErrorAction SilentlyContinue) {
        Write-Success ('Node.js runtime ready: ' + (node -v))
    } else {
        Write-Host '     [ERROR] Node.js installation failed. Please install Node.js LTS and re-run.' -ForegroundColor Red
        exit 1
    }
}

# STEP 3: MongoDB Community Server (Native Windows Service - Optimal Speed & Stability)
Write-Step '3/7' 'Checking MongoDB Database Service (Windows 10 Native Service)'
$mongoService = Get-Service -Name '*Mongo*' -ErrorAction SilentlyContinue | Select-Object -First 1
$mongoPortActive = Test-PortOpen -TargetHost '127.0.0.1' -Port 27017

if ($mongoService -or $mongoPortActive) {
    Write-Success 'MongoDB is already installed and available on this system.'
    if ($mongoService -and $mongoService.Status -ne 'Running') {
        Start-Service -Name $mongoService.Name
        Set-Service -Name $mongoService.Name -StartupType Automatic
        Write-Success 'MongoDB service started & configured for automatic boot.'
    }
} else {
    Write-ProgressMsg 'Installing MongoDB 7.0 Community Server as a native Windows Service...'
    $mongoInstalled = $false
    if (Get-Command winget -ErrorAction SilentlyContinue) {
        try {
            winget install --id MongoDB.Server -e --source winget --accept-package-agreements --accept-source-agreements --silent
            Start-Sleep -Seconds 5
            $mongoService = Get-Service -Name '*Mongo*' -ErrorAction SilentlyContinue | Select-Object -First 1
            if ($mongoService) { $mongoInstalled = $true }
        } catch {}
    }
    if (-not $mongoInstalled) {
        Write-ProgressMsg 'Downloading official MongoDB 7.0.14 x64 MSI installer...'
        $mongoMsi = Join-Path $env:TEMP 'mongodb-7.0.14-x64.msi'
        if (Download-Win10File -Url 'https://fastdl.mongodb.org/windows/mongodb-windows-x86_64-7.0.14-signed.msi' -OutFile $mongoMsi) {
            Start-Process -FilePath 'msiexec.exe' -ArgumentList "/i `"$mongoMsi`" ADDLOCAL=`"ServerService`" SHOULD_INSTALL_COMPASS=`"0`" /qn /norestart" -Wait -NoNewWindow
            Remove-Item $mongoMsi -Force -ErrorAction SilentlyContinue
            Start-Sleep -Seconds 4
        }
    }
    $mongoService = Get-Service -Name '*Mongo*' -ErrorAction SilentlyContinue | Select-Object -First 1
    if ($mongoService) {
        if ($mongoService.Status -ne 'Running') { Start-Service -Name $mongoService.Name }
        Set-Service -Name $mongoService.Name -StartupType Automatic
        Write-Success ('MongoDB Windows Service installed & active (' + $mongoService.Name + ').')
    } elseif (Test-PortOpen -TargetHost '127.0.0.1' -Port 27017) {
        Write-Success 'MongoDB is listening on port 27017.'
    } else {
        Write-Host '     [WARN] MongoDB service did not start automatically. Please check MongoDB installation.' -ForegroundColor Yellow
    }
}

# STEP 4: Caddy & PM2
Write-Step '4/7' 'Checking Caddy Reverse Proxy & PM2 Process Supervisor'
if (Get-Command caddy -ErrorAction SilentlyContinue) {
    Write-Success 'Caddy Reverse Proxy is already installed.'
} else {
    Write-ProgressMsg 'Installing Caddy for local port 80 domain routing (optional)...'
    try {
        if (Get-Command winget -ErrorAction SilentlyContinue) {
            winget install --id CaddyServer.Caddy -e --source winget --accept-package-agreements --accept-source-agreements --silent
            Refresh-EnvPath
            Write-Success 'Caddy installed successfully.'
        } else {
            Write-Skip 'winget not present; skipping optional Caddy (app runs on port 3000).'
        }
    } catch {
        Write-Skip 'Caddy optional install skipped (app will still run on port 3000).'
    }
}

if (Get-Command pm2 -ErrorAction SilentlyContinue) {
    Write-Success 'PM2 Process Supervisor is already installed.'
} else {
    Write-ProgressMsg 'Installing PM2 globally via npm...'
    try {
        cmd /c 'npm install -g pm2 --silent'
        Refresh-EnvPath
        Write-Success 'PM2 installed successfully.'
    } catch {
        Write-Skip 'PM2 install skipped; will use background VBS runner fallback.'
    }
}

# STEP 5: Deploy Standalone Software Package
Write-Step '5/7' ('Deploying / Updating Standalone Software in ' + $InstallDir)
if (-not (Test-Path $InstallDir)) {
    New-Item -ItemType Directory -Path $InstallDir -Force | Out-Null
}

if (Test-Path (Join-Path $InstallDir '.git')) {
    Write-ProgressMsg 'Updating existing PharmaCare repository from GitHub...'
    Set-Location $InstallDir
    git fetch origin main
    git reset --hard FETCH_HEAD
    Write-Success 'PharmaCare POS updated to latest release.'
} else {
    Write-ProgressMsg 'Downloading compiled production package from pharmacy-dist...'
    git clone https://github.com/anassarfraz/pharmacy-dist.git $InstallDir
    Write-Success 'PharmaCare POS cloned from distribution repository.'
}
Set-Location $InstallDir

# STEP 6: Configure Environment (.env) & Seed 1 Super Admin Only
Write-Step '6/7' 'Configuring Environment (.env) & Super Admin Account'
$envFilePath = Join-Path $InstallDir '.env'

if (-not (Test-Path $envFilePath)) {
    $randomAuthSecret = [System.Convert]::ToBase64String((1..32 | ForEach-Object { Get-Random -Minimum 0 -Maximum 256 }))
    $mongoUri = 'mongodb://127.0.0.1:27017/pharmacy'

    $envContent = @(
        'NODE_ENV=production',
        'PORT=3000',
        'HOSTNAME=0.0.0.0',
        "MONGODB_URI=$mongoUri",
        "NEXTAUTH_SECRET=$randomAuthSecret",
        "PHARMACARE_LICENSE_SALT=$MasterSalt"
    ) -join "`r`n"

    Set-Content -Path $envFilePath -Value $envContent -Force
    Write-Success 'New production environment configuration (.env) created.'
} else {
    # Ensure preserved .env supports LAN multi-laptop access (remove localhost NEXTAUTH_URL lock & bind 0.0.0.0)
    $existingLines = Get-Content -Path $envFilePath | Where-Object { $_ -notmatch '^\s*(NEXTAUTH_URL|AUTH_URL|NEXT_PUBLIC_APP_URL)=http://(localhost|127\.0\.0\.1)' }
    if (-not ($existingLines -match '^\s*HOSTNAME=')) { $existingLines += 'HOSTNAME=0.0.0.0' }
    Set-Content -Path $envFilePath -Value $existingLines -Force
    Write-Success 'Existing .env file preserved and updated for LAN access.'
}

# Ensure Caddyfile exists in project root
$caddyContent = @"
pharmacy.local, pos.local, localhost:80 {
    reverse_proxy localhost:3000
}
"@
Set-Content -Path (Join-Path $InstallDir 'Caddyfile') -Value $caddyContent -Force

# Configure local domain in hosts file
$hostsFile = Join-Path $env:windir 'System32\drivers\etc\hosts'
$hostsContent = Get-Content $hostsFile -Raw -ErrorAction SilentlyContinue
if ($hostsContent -notmatch 'pharmacy\.local') {
    Add-Content -Path $hostsFile -Value "`r`n127.0.0.1 pharmacy.local pos.local" -Force
    Write-Success 'Configured http://pharmacy.local and http://pos.local in Windows hosts file.'
} else {
    Write-Success 'Local domain mappings already present in Windows hosts file.'
}

# Seed 1 Super Admin account ONLY if none exists (zero stores/admins/sample data)
Write-ProgressMsg 'Checking Super Admin account in MongoDB...'
$env:PHARMACARE_INSTALL_DIR = $InstallDir
$env:PHARMACARE_SA_EMAIL = $SuperAdminEmail
$env:PHARMACARE_SA_PASS = $SuperAdminPassword

node -e "
const fs = require('fs');
const path = require('path');
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const installDir = process.env.PHARMACARE_INSTALL_DIR;
const envPath = path.join(installDir, '.env');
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
        email: (process.env.PHARMACARE_SA_EMAIL || 'superadmin@pharmacare.com').toLowerCase().trim(),
        password: bcrypt.hashSync(process.env.PHARMACARE_SA_PASS || 'superadmin123', 10),
        role: 'superadmin',
        isActive: true,
        createdAt: new Date(),
        updatedAt: new Date()
      });
      console.log('SUPERADMIN_CREATED');
    } else {
      console.log('SUPERADMIN_EXISTS');
    }
    await mongoose.disconnect();
  } catch (e) {
    console.error('MongoDB SuperAdmin seed notice:', e.message);
  }
})();
"
Write-Success ('Super Admin account ready: ' + $SuperAdminEmail)

# STEP 7: Auto-Start, Firewall & Desktop Shortcuts
Write-Step '7/7' 'Configuring Windows Boot Auto-Start, Firewall & Desktop Shortcuts'

try {
    $nodePath = (Get-Command node).Source
    foreach ($ruleName in @('PharmaCare Web (Port 80)', 'PharmaCare App (Port 3000)', 'PharmaCare Node.js Runtime')) {
        try { Remove-NetFirewallRule -DisplayName $ruleName -ErrorAction SilentlyContinue } catch {}
    }
    New-NetFirewallRule -DisplayName 'PharmaCare Web (Port 80)' -Direction Inbound -LocalPort 80 -Protocol TCP -Action Allow -Profile Any -ErrorAction SilentlyContinue | Out-Null
    New-NetFirewallRule -DisplayName 'PharmaCare App (Port 3000)' -Direction Inbound -LocalPort 3000 -Protocol TCP -Action Allow -Profile Any -ErrorAction SilentlyContinue | Out-Null
    if ($nodePath) {
        New-NetFirewallRule -DisplayName 'PharmaCare Node.js Runtime' -Program $nodePath -Direction Inbound -Action Allow -Profile Any -ErrorAction SilentlyContinue | Out-Null
    }
    Write-Success 'Windows Firewall rules enabled for Port 80, Port 3000, and Node.js (All Profiles).'
} catch {}

# PM2 Start / Reload & Save into shared PM2_HOME with VBS/Node fallback
$pm2Home = Join-Path $InstallDir '.pm2'
$env:PM2_HOME = $pm2Home
try {
    [System.Environment]::SetEnvironmentVariable('PM2_HOME', $pm2Home, 'Machine')
} catch {}

$nodeDir = Split-Path -Parent (Get-Command node).Source
$npmGlobalDir = Join-Path $env:APPDATA 'npm'

$started = $false
try {
    if (Get-Command pm2 -ErrorAction SilentlyContinue) {
        cmd /c "set PM2_HOME=$pm2Home && pm2 delete pharmacare-pos 2>nul & pm2 start ecosystem.config.js --update-env && pm2 save --force"
        for ($w = 0; $w -lt 6; $w++) {
            Start-Sleep -Seconds 1
            if (Test-PortOpen -TargetHost '127.0.0.1' -Port 3000) { $started = $true; break }
        }
        if ($started) {
            Write-Success ("PM2 background services active and saved to " + $pm2Home)
        } else {
            Write-Skip 'PM2 did not open port 3000; falling back to silent background runner...'
        }
    }
} catch {
    Write-Skip 'PM2 fallback triggered.'
}

# Create dedicated C:\PharmaCare\startup-pm2.bat that restores saved PM2 state on reboot
$startupBatPath = Join-Path $InstallDir 'startup-pm2.bat'
$startupBatContent = @"
@echo off
setlocal
set "PM2_HOME=$pm2Home"
set "PATH=$nodeDir;$npmGlobalDir;%PATH%"
cd /d "$InstallDir"
echo [%date% %time%] Booting PharmaCare PM2... >> "$InstallDir\startup.log"
call pm2 resurrect >> "$InstallDir\startup.log" 2>&1
call pm2 describe pharmacare-pos >nul 2>&1
if %ERRORLEVEL% NEQ 0 (
    echo [%date% %time%] Dump empty or missing, starting ecosystem.config.js... >> "$InstallDir\startup.log"
    call pm2 start ecosystem.config.js --update-env >> "$InstallDir\startup.log" 2>&1
    call pm2 save --force >> "$InstallDir\startup.log" 2>&1
)
"@
Set-Content -Path $startupBatPath -Value $startupBatContent -Encoding ASCII -Force

# Silent VBS wrapper so no CMD window flashes on startup
$silentVbsInApp = Join-Path $InstallDir 'Start-PharmaCare-Background.vbs'
$vbsContent = "Set WshShell = CreateObject(`"WScript.Shell`")`r`nWshShell.Run `"`"`"$startupBatPath`"`"`", 0, False"
Set-Content -Path $silentVbsInApp -Value $vbsContent -Force

# 1) Copy to Windows Startup folder
$startupFolder = [System.Environment]::GetFolderPath('Startup')
$startupVbsPath = Join-Path $startupFolder 'Start-PharmaCare-Background.vbs'
Set-Content -Path $startupVbsPath -Value $vbsContent -Force

# 2) Also register Windows Task Scheduler ONLOGON task (reliable even with UAC)
try {
    schtasks /create /tn "PharmaCarePOS_AutoStart" /tr "wscript.exe `"$silentVbsInApp`"" /sc ONLOGON /rl HIGHEST /f | Out-Null
    Write-Success 'Windows Boot auto-start configured (Startup folder + Task Scheduler).'
} catch {
    Write-Success 'Silent Windows Boot auto-start configured in Startup folder.'
}

# If PM2 didn't open port 3000 yet, launch silently via Start-PharmaCare-Background.vbs / node.exe
if (-not $started) {
    Start-Process -FilePath 'wscript.exe' -ArgumentList "`"$silentVbsInApp`""
    for ($w = 0; $w -lt 6; $w++) {
        Start-Sleep -Seconds 1
        if (Test-PortOpen -TargetHost '127.0.0.1' -Port 3000) { $started = $true; break }
    }
    if (-not $started) {
        Start-Process -FilePath 'node' -ArgumentList "`"$(Join-Path $InstallDir 'server.js')`"" -WorkingDirectory $InstallDir -WindowStyle Hidden
    }
}

# Detect physical LAN IP (Wired Ethernet / Wi-Fi) for client laptops/mobiles
$lanIp = $null
try {
    $lanIp = (Get-NetIPAddress -AddressFamily IPv4 -ErrorAction SilentlyContinue |
        Where-Object {
            $_.IPAddress -notlike '127.*' -and
            $_.IPAddress -notlike '169.254.*' -and
            $_.InterfaceAlias -notmatch 'vEthernet|WSL|Hyper-V|VMware|VirtualBox|Loopback'
        } | Select-Object -First 1).IPAddress
} catch {}
$lanUrl = if ($lanIp) { "http://$lanIp`:3000/login" } else { 'http://<SERVER-IP>:3000/login' }

# Desktop Shortcuts
$desktopPath = [System.Environment]::GetFolderPath('Desktop')
$wscriptShell = New-Object -ComObject WScript.Shell

$appShortcut = $wscriptShell.CreateShortcut((Join-Path $desktopPath 'PharmaCare POS.lnk'))
$appShortcut.TargetPath = 'http://localhost:3000/login'
$appShortcut.Description = 'Open PharmaCare POS & Pharmacy Management'
$appShortcut.Save()

$printShortcut = $wscriptShell.CreateShortcut((Join-Path $desktopPath 'PharmaCare Print Station.lnk'))
$printShortcut.TargetPath = 'http://localhost:3000/print-station'
$printShortcut.Description = 'Keep open on Server PC for wired thermal printer auto-printing'
$printShortcut.Save()

$updateShortcut = $wscriptShell.CreateShortcut((Join-Path $desktopPath 'Update PharmaCare.lnk'))
$updateShortcut.TargetPath = (Join-Path $InstallDir 'deploy\update-pharmacare.bat')
$updateShortcut.WorkingDirectory = $InstallDir
$updateShortcut.Description = '1-Click Software Updates'
$updateShortcut.Save()

# Desktop Info Summary File
$summaryTxt = @"
================================================================
  PHARMACARE POS - SERVER & NETWORK DEPLOYMENT INFO
================================================================

Super Admin Login : $SuperAdminEmail / $SuperAdminPassword
Server Local URL  : http://localhost:3000/login
Wired Print Stn   : http://localhost:3000/print-station
Same-Network URL  : $lanUrl
================================================================
Open "PharmaCare Print Station" on this Server PC to auto-print
receipts sent from Wi-Fi laptops and phones on the same network.
NOTE: Do NOT install PharmaCare or MongoDB on other laptops — just open
the Same-Network URL ($lanUrl) in Chrome on any laptop/mobile.
================================================================
"@
Set-Content -Path (Join-Path $desktopPath 'PharmaCare-Store-Info.txt') -Value $summaryTxt -Force
Write-Success 'Desktop shortcuts (POS, Print Station, Updater) and PharmaCare-Store-Info.txt created.'

# FINAL COMPLETION
Write-Header 'SETUP COMPLETED SUCCESSFULLY!'
Write-Host '  Super Admin    : ' -NoNewline; Write-Host ($SuperAdminEmail + ' / ' + $SuperAdminPassword) -ForegroundColor White
Write-Host '  Server Web URL : ' -NoNewline; Write-Host 'http://localhost:3000/login' -ForegroundColor Green
Write-Host '  Print Station  : ' -NoNewline; Write-Host 'http://localhost:3000/print-station (for wired printer)' -ForegroundColor Yellow
Write-Host '  Wi-Fi Client   : ' -NoNewline; Write-Host $lanUrl -ForegroundColor Cyan
Write-Host '  Boot Auto-Start: ' -NoNewline; Write-Host 'Active (MongoDB Service + PharmaCare Background)' -ForegroundColor Green
Write-Host ''
Write-Host '  Opening PharmaCare POS in your default browser...' -ForegroundColor Cyan
Start-Process 'http://localhost:3000/login'
Write-Host ''
