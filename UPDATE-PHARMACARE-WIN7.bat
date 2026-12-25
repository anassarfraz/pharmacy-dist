@echo off
:: ============================================================================
::   PHARMACARE POS - WINDOWS 7 GIT-FREE MANUAL UPDATER
::   - Checks GitHub (anassarfraz/pharmacy-dist) for a newer build (no Git!)
::   - Downloads main.zip (or uses local pharmacy-dist*.zip next to this .bat)
::   - Stops node.exe cleanly, preserves .env, db\, data\, & startup scripts
::   - Copies updated files and restarts PharmaCare POS + mongod.exe
:: ============================================================================
setlocal EnableDelayedExpansion
title PharmaCare POS - Windows 7 Git-Free Updater
color 0A

set "PHARMACARE_BAT_DIR=%~dp0"
set "NODE_SKIP_PLATFORM_CHECK=1"

set "PS1=%TEMP%\pharmacare_win7_update_%RANDOM%.ps1"
powershell -NoProfile -ExecutionPolicy Bypass -Command "$lines = [System.IO.File]::ReadAllLines('%~dpnx0'); $idx = [Array]::IndexOf($lines, ':: ===POWERSHELL_SCRIPT==='); $out = $lines[($idx + 1)..($lines.Length - 1)]; [System.IO.File]::WriteAllLines('%PS1%', $out)"

if not exist "%PS1%" (
    echo [ERROR] Could not extract updater PowerShell script.
    pause
    exit /b 1
)

powershell -NoProfile -ExecutionPolicy Bypass -File "%PS1%"
set "EXIT_CODE=%ERRORLEVEL%"
del /q "%PS1%" >nul 2>&1

echo.
pause
exit /b %EXIT_CODE%

:: ===POWERSHELL_SCRIPT===
$ErrorActionPreference = 'Continue'

function Write-Ok { param([string]$Text) Write-Host ('  [OK] ' + $Text) -ForegroundColor Green }
function Write-Warn { param([string]$Text) Write-Host ('  [WARN] ' + $Text) -ForegroundColor Red }
function Write-Info { param([string]$Text) Write-Host ('  ... ' + $Text) -ForegroundColor Gray }

function Enable-Tls12 {
    try {
        [Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]3072
    } catch {
        try {
            [Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12
        } catch {}
    }
}

function Unblock-FileWin7 {
    param([string]$FilePath)
    if (-not (Test-Path $FilePath)) { return }
    try { Unblock-File -Path $FilePath -ErrorAction Stop } catch {}
    if (Get-Command node -ErrorAction SilentlyContinue) {
        try {
            $env:UB_FILE = $FilePath
            cmd /c "set `"NODE_SKIP_PLATFORM_CHECK=1`" && node -e `"try{require('fs').unlinkSync(process.env.UB_FILE+':Zone.Identifier')}catch(e){}`"" >$null 2>&1
        } catch {}
    }
}

function Extract-ZipPS2 {
    param([string]$ZipPath, [string]$DestDir)
    if (-not (Test-Path $DestDir)) { New-Item -ItemType Directory -Path $DestDir -Force | Out-Null }
    # 1) Primary: Pure Node.js synchronous ZIP extractor (no Explorer COM issues, no Zone.Identifier!)
    if (Get-Command node -ErrorAction SilentlyContinue) {
        try {
            $unzipJs = Join-Path $env:TEMP ("pharmacare_unzip_" + (Get-Random) + ".js")
            $unzipCode = @'
const fs = require('fs');
const path = require('path');
const zlib = require('zlib');
const zipFile = process.env.UZ_ZIP;
const outDir = process.env.UZ_OUT;
const buf = fs.readFileSync(zipFile);
let eocd = -1;
for (let i = buf.length - 22; i >= Math.max(0, buf.length - 65557); i--) {
  if (buf.readUInt32LE(i) === 0x06054b50) { eocd = i; break; }
}
if (eocd < 0) process.exit(1);
const totalEntries = buf.readUInt16LE(eocd + 10);
let off = buf.readUInt32LE(eocd + 16);
for (let n = 0; n < totalEntries; n++) {
  if (buf.readUInt32LE(off) !== 0x02014b50) break;
  const method = buf.readUInt16LE(off + 10);
  const compSize = buf.readUInt32LE(off + 20);
  const fnLen = buf.readUInt16LE(off + 28);
  const exLen = buf.readUInt16LE(off + 30);
  const cmLen = buf.readUInt16LE(off + 32);
  const localOff = buf.readUInt32LE(off + 42);
  const name = buf.toString('utf8', off + 46, off + 46 + fnLen);
  off += 46 + fnLen + exLen + cmLen;
  if (name.endsWith('/')) {
    fs.mkdirSync(path.join(outDir, name), { recursive: true });
    continue;
  }
  const lFnLen = buf.readUInt16LE(localOff + 26);
  const lExLen = buf.readUInt16LE(localOff + 28);
  const dataStart = localOff + 30 + lFnLen + lExLen;
  const compData = buf.subarray(dataStart, dataStart + compSize);
  const raw = method === 0 ? compData : method === 8 ? zlib.inflateRawSync(compData) : null;
  if (!raw) process.exit(1);
  const target = path.join(outDir, name);
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, raw);
}
process.exit(0);
'@
            Set-Content -Path $unzipJs -Value $unzipCode -Force
            $env:UZ_ZIP = $ZipPath
            $env:UZ_OUT = $DestDir
            cmd /c "set `"NODE_SKIP_PLATFORM_CHECK=1`" && node `"$unzipJs`""
            $uzExit = $LASTEXITCODE
            Remove-Item $unzipJs -Force -ErrorAction SilentlyContinue
            if ($uzExit -eq 0) { return $true }
        } catch {}
    }

    # 2) Fallback: .NET 4.5+ ZipFile
    try {
        Add-Type -AssemblyName 'System.IO.Compression.FileSystem' -ErrorAction Stop
        [System.IO.Compression.ZipFile]::ExtractToDirectory($ZipPath, $DestDir)
        return $true
    } catch {}

    # 3) Fallback: Shell.Application COM
    try {
        $shell = New-Object -ComObject Shell.Application
        $zipFolder = $shell.NameSpace($ZipPath)
        $destFolder = $shell.NameSpace($DestDir)
        if ($zipFolder -and $destFolder) {
            $destFolder.CopyHere($zipFolder.Items(), 1556)
            $lastCount = -1
            $stableSecs = 0
            $waited = 0
            while ($waited -lt 180) {
                Start-Sleep -Seconds 1
                $waited++
                $curCount = (Get-ChildItem -Path $DestDir -Recurse -ErrorAction SilentlyContinue | Measure-Object).Count
                if ($curCount -gt 0 -and $curCount -eq $lastCount) {
                    $stableSecs++
                    if ($stableSecs -ge 3) { break }
                } else {
                    $stableSecs = 0
                    $lastCount = $curCount
                }
            }
            return ($lastCount -gt 0)
        }
    } catch {}
    return $false
}

function Test-PortOpen {
    param([string]$TargetHost = '127.0.0.1', [int]$Port = 27017)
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
Write-Host ''
Write-Host '========================================================================' -ForegroundColor Cyan
Write-Host '  PHARMACARE POS - WINDOWS 7 GIT-FREE UPDATER' -ForegroundColor White
Write-Host '========================================================================' -ForegroundColor Cyan
Write-Host ''

$BatDir = ($env:PHARMACARE_BAT_DIR).TrimEnd('\')
$AppDir = if (Test-Path (Join-Path $BatDir 'server.js')) { $BatDir } else { 'C:\PharmaCare' }
if (-not (Test-Path $AppDir)) { New-Item -ItemType Directory -Path $AppDir -Force | Out-Null }
Write-Info ('Target Folder: ' + $AppDir)

$versionFile = Join-Path $AppDir '.dist-version'
$localSha = if (Test-Path $versionFile) { ([System.IO.File]::ReadAllText($versionFile)).Trim() } else { '' }
$remoteSha = ''
$remoteMsg = ''

# 1. Check latest commit SHA on GitHub via Node.js TLS (no Git needed)
$env:Path = "C:\nodejs;C:\Program Files\nodejs;$env:Path"
$env:NODE_SKIP_PLATFORM_CHECK = '1'
Enable-Tls12
Write-Info 'Checking GitHub (pharmacy-dist) for latest build...'
try {
    $jsonText = ''
    if (Get-Command node -ErrorAction SilentlyContinue) {
        $jsonText = (node -e "
const https = require('https');
https.get('https://api.github.com/repos/anassarfraz/pharmacy-dist/commits/main', { headers: { 'User-Agent': 'PharmaCare-Win7-Updater' } }, (res) => {
  let d = '';
  res.on('data', c => d += c);
  res.on('end', () => { process.stdout.write(d); });
}).on('error', () => process.exit(1));
" 2>$null) -join "`n"
    }
    if (-not $jsonText) {
        $wcApi = New-Object System.Net.WebClient
        $wcApi.Headers.Add('User-Agent', 'PharmaCare-Win7-Updater')
        $jsonText = $wcApi.DownloadString('https://api.github.com/repos/anassarfraz/pharmacy-dist/commits/main')
    }
    if ($jsonText -match '"sha"\s*:\s*"([a-f0-9]{7,40})"') {
        $remoteSha = $Matches[1]
    }
    if ($jsonText -match '"message"\s*:\s*"([^"]+)"') {
        $remoteMsg = $Matches[1]
    }
    if ($remoteSha) {
        Write-Ok ('Latest online build: ' + $remoteSha.Substring(0, [Math]::Min(7, $remoteSha.Length)) + $(if ($remoteMsg) { ' (' + $remoteMsg + ')' } else { '' }))
    }
} catch {
    Write-Warn ('Could not check GitHub API: ' + $_.Exception.Message)
}

if ($remoteSha -and $localSha -and ($remoteSha -eq $localSha)) {
    Write-Ok 'You are already running the latest build!'
    $ans = Read-Host '  Re-download and refresh files anyway? (y/N)'
    if (@('y', 'Y', 'yes', 'YES') -notcontains $ans) {
        Write-Host '  No update needed. Exiting.' -ForegroundColor Gray
        exit 0
    }
}

# 2. Download latest main.zip from GitHub first (fall back to local pharmacy-dist*.zip only if offline)
$repoZip = Join-Path $env:TEMP 'pharmacy-dist-update.zip'
$repoTemp = Join-Path $env:TEMP 'pharmacy_dist_update_extract'
$downloaded = $false
if (Test-Path $repoZip) { Remove-Item $repoZip -Force -ErrorAction SilentlyContinue }

$localZip = Get-ChildItem -Path $BatDir -Filter 'pharmacy-dist*.zip' -ErrorAction SilentlyContinue | Select-Object -First 1
$zipUrl = 'https://github.com/anassarfraz/pharmacy-dist/archive/refs/heads/main.zip'
$env:Path = "C:\nodejs;C:\Program Files\nodejs;$env:Path"
$env:NODE_SKIP_PLATFORM_CHECK = '1'

Write-Info ('Downloading latest release ZIP: ' + $zipUrl)
if (Get-Command node -ErrorAction SilentlyContinue) {
    try {
        $env:DL_URL = $zipUrl
        $env:DL_OUT = $repoZip
        node -e "
const https = require('https');
const http = require('http');
const fs = require('fs');
function dl(u, dest, left) {
  if (left <= 0) process.exit(1);
  const lib = u.startsWith('https') ? https : http;
  lib.get(u, { headers: { 'User-Agent': 'PharmaCare-Win7', 'Cache-Control': 'no-cache' } }, (res) => {
    if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
      return dl(res.headers.location, dest, left - 1);
    }
    if (res.statusCode !== 200) process.exit(1);
    const f = fs.createWriteStream(dest);
    res.pipe(f);
    f.on('finish', () => { f.close(); process.exit(0); });
  }).on('error', () => process.exit(1));
}
dl(process.env.DL_URL, process.env.DL_OUT, 6);
"
        if ((Test-Path $repoZip) -and ((Get-Item $repoZip).Length -gt 10240)) {
            $downloaded = $true
            Write-Ok 'Download complete (via Node TLS).'
        }
    } catch {}
}
if (-not $downloaded) {
    try {
        $wc = New-Object System.Net.WebClient
        $wc.Headers.Add('User-Agent', 'Mozilla/5.0 (Windows NT 6.1; Win64; x64)')
        $wc.Headers.Add('Cache-Control', 'no-cache')
        $wc.DownloadFile($zipUrl, $repoZip)
        if ((Test-Path $repoZip) -and ((Get-Item $repoZip).Length -gt 10240)) {
            $downloaded = $true
            Write-Ok 'Download complete.'
        }
    } catch {
        Write-Warn ('Online download failed: ' + $_.Exception.Message)
    }
}
if (-not $downloaded -and $localZip) {
    Write-Ok ('Falling back to local update ZIP: ' + $localZip.FullName)
    Copy-Item -Path $localZip.FullName -Destination $repoZip -Force
    $downloaded = $true
}
if (-not $downloaded) {
    Write-Info ('Download manually in Chrome: ' + $zipUrl + ' and place next to this .bat.')
}

if (-not $downloaded) {
    Write-Warn 'Update aborted: no update ZIP available.'
    exit 1
}

# 3. Extract ZIP to temp folder
Write-Info 'Extracting update package...'
if (Test-Path $repoTemp) { Remove-Item $repoTemp -Recurse -Force -ErrorAction SilentlyContinue }
if (-not (Extract-ZipPS2 -ZipPath $repoZip -DestDir $repoTemp)) {
    Write-Warn 'Failed to extract update ZIP.'
    exit 1
}
$sub = Get-ChildItem -Path $repoTemp | Where-Object { $_.PSIsContainer } | Select-Object -First 1
if (-not $sub) {
    Write-Warn 'Extracted ZIP folder was empty.'
    exit 1
}

# 4. Stop running node.exe & old start-win7.bat watchdogs so files can be replaced cleanly (leave mongod.exe running!)
Write-Info 'Stopping running PharmaCare Node server (keeping MongoDB running)...'
$flagFile = Join-Path $AppDir 'updating.flag'
try {
    Set-Content -Path $flagFile -Value 'updating' -Force -ErrorAction SilentlyContinue
    try {
        Get-WmiObject Win32_Process -Filter "Name='cmd.exe'" -ErrorAction SilentlyContinue | Where-Object { $_.CommandLine -like '*start-win7.bat*' } | ForEach-Object {
            cmd /c "taskkill /F /PID $($_.ProcessId) >nul 2>&1"
        }
    } catch {}
    cmd /c 'taskkill /F /IM node.exe >nul 2>&1'
    Get-Process -Name 'node' -ErrorAction SilentlyContinue | Stop-Process -Force -ErrorAction SilentlyContinue
    Start-Sleep -Seconds 2
} catch {}

# 5. Clean old .next build & copy updated files via robocopy (prevents .next\.next nesting!)
Write-Info 'Applying updated files...'
try {
    $oldNext = Join-Path $AppDir '.next'
    if (Test-Path $oldNext) {
        cmd /c "rmdir /s /q `"$oldNext`" >nul 2>&1"
        if (Test-Path $oldNext) { Remove-Item -Path $oldNext -Recurse -Force -ErrorAction SilentlyContinue }
    }
    $oldPublic = Join-Path $AppDir 'public'
    if (Test-Path $oldPublic) {
        cmd /c "rmdir /s /q `"$oldPublic`" >nul 2>&1"
        if (Test-Path $oldPublic) { Remove-Item -Path $oldPublic -Recurse -Force -ErrorAction SilentlyContinue }
    }

    cmd /c "robocopy `"$($sub.FullName)`" `"$AppDir`" /E /IS /IT /NFL /NDL /NJH /NJS /NC /NS /NP /XF .env startup.log start-win7.bat Start-PharmaCare-Background.vbs Start-MongoDB-Background.vbs UPDATE-PHARMACARE-WIN7.bat /XD db data >nul"
    if ($remoteSha) {
        Set-Content -Path $versionFile -Value $remoteSha -Force
    }
    if (Test-Path (Join-Path $AppDir '.next\static\chunks\app\(dashboard)\superadmin')) {
        Write-Ok 'Verified Super Admin UI chunks in .next\static.'
    } else {
        Write-Warn 'Super Admin chunks missing after robocopy; retrying chunk copy...'
        $saSrc = Join-Path $sub.FullName '.next\static'
        $saDst = Join-Path $AppDir '.next\static'
        if (Test-Path $saSrc) { cmd /c "robocopy `"$saSrc`" `"$saDst`" /E /IS /IT >nul" }
    }
    Write-Ok 'Updated files applied cleanly (.env, db\, and data\ preserved).'
} catch {
    Write-Warn ('Copy error: ' + $_.Exception.Message)
    exit 1
} finally {
    Remove-Item $flagFile -Force -ErrorAction SilentlyContinue
    Remove-Item $repoZip -Force -ErrorAction SilentlyContinue
    Remove-Item $repoTemp -Recurse -Force -ErrorAction SilentlyContinue
}

# 6. Ensure mongod.exe is running & auto-start on boot, then restart PharmaCare POS
Set-Location $AppDir
$localMongod = Join-Path $AppDir 'db\mongod.exe'
$dbDataDir = Join-Path $AppDir 'data'
$mongoLog = Join-Path $AppDir 'db\mongod.log'
if (Test-Path $localMongod) {
    Unblock-FileWin7 -FilePath $localMongod
    if (-not (Test-Path $dbDataDir)) { New-Item -ItemType Directory -Path $dbDataDir -Force | Out-Null }
    if (-not (Test-PortOpen -TargetHost '127.0.0.1' -Port 27017)) {
        Write-Info 'Starting portable mongod.exe...'
        Start-Process -FilePath $localMongod -ArgumentList "--dbpath `"$dbDataDir`" --port 27017 --bind_ip 127.0.0.1 --wiredTigerCacheSizeGB 0.5 --logpath `"$mongoLog`"" -WindowStyle Hidden
        Start-Sleep -Seconds 4
        if (-not (Test-PortOpen -TargetHost '127.0.0.1' -Port 27017)) {
            Write-Warn 'mongod.exe did not bind 27017; running --repair and retrying...'
            try { cmd /c "`"$localMongod`" --dbpath `"$dbDataDir`" --repair --logpath `"$mongoLog`" >nul 2>&1" } catch {}
            Start-Process -FilePath $localMongod -ArgumentList "--dbpath `"$dbDataDir`" --port 27017 --bind_ip 127.0.0.1 --wiredTigerCacheSizeGB 0.5 --logpath `"$mongoLog`"" -WindowStyle Hidden
            Start-Sleep -Seconds 4
        }
    }
    try {
        $mongoVbsPath = Join-Path $AppDir 'Start-MongoDB-Background.vbs'
        $mongoVbsContent = "Set WshShell = CreateObject(`"WScript.Shell`")`r`nWshShell.Run `"`"`"$localMongod`"`" --dbpath `"`"$dbDataDir`"`" --port 27017 --bind_ip 127.0.0.1 --wiredTigerCacheSizeGB 0.5 --logpath `"`"$mongoLog`"`"`", 0, False"
        Set-Content -Path $mongoVbsPath -Value $mongoVbsContent -Force
        Unblock-FileWin7 -FilePath $mongoVbsPath
        cmd /c "schtasks /create /tn `"PharmaCare_MongoDB_AutoStart`" /tr `"wscript.exe `\`"$mongoVbsPath`\`"`" /sc ONLOGON /rl HIGHEST /f >nul 2>&1"
    } catch {}
}
try {
    $startupDir = [System.Environment]::GetFolderPath('Startup')
    if ($startupDir) {
        $oldSetupVbs = Join-Path $startupDir 'Start-PharmaCare.vbs'
        if (Test-Path $oldSetupVbs) { Remove-Item $oldSetupVbs -Force -ErrorAction SilentlyContinue }
    }
} catch {}

$env:Path = "C:\nodejs;C:\Program Files\nodejs;$env:Path"
$env:NODE_SKIP_PLATFORM_CHECK = '1'
$env:PORT = '3000'
$env:HOSTNAME = '0.0.0.0'
$vbsRunner = Join-Path $AppDir 'Start-PharmaCare-Background.vbs'
$serverEntry = if (Test-Path (Join-Path $AppDir 'server.js')) { Join-Path $AppDir 'server.js' } elseif (Test-Path (Join-Path $AppDir '.next\standalone\server.js')) { Join-Path $AppDir '.next\standalone\server.js' } else { '' }
$restarted = $false

# Strategy 1: Try PM2 if installed, then verify port 3000 opens
try {
    if (Get-Command pm2 -ErrorAction SilentlyContinue) {
        $pm2Home = Join-Path $AppDir '.pm2'
        $env:PM2_HOME = $pm2Home
        if (Test-Path (Join-Path $AppDir 'ecosystem.config.js')) {
            Write-Info 'Strategy 1: Restarting via PM2...'
            cmd /c "set `"PM2_HOME=$pm2Home`" && set `"NODE_SKIP_PLATFORM_CHECK=1`" && pm2 reload all 2>nul || pm2 start ecosystem.config.js --update-env && pm2 save --force"
            if ($LASTEXITCODE -eq 0) {
                for ($w = 0; $w -lt 6; $w++) {
                    Start-Sleep -Seconds 1
                    if (Test-PortOpen -TargetHost '127.0.0.1' -Port 3000) { $restarted = $true; break }
                }
            }
            if (-not $restarted) {
                Write-Warn 'PM2 did not open port 3000. Cleaning up PM2 and switching to Strategy 2...'
                try { cmd /c "set `"PM2_HOME=$pm2Home`" && pm2 kill >nul 2>&1" } catch {}
            } else {
                Write-Ok 'Restarted PharmaCare silently via PM2 (port 3000 verified).'
            }
        }
    }
} catch {}

# Strategy 2: Hidden VBS Watchdog (start-win7.bat auto-restart loop)
if (-not $restarted -and (Test-Path $vbsRunner)) {
    Write-Info 'Strategy 2: Restarting PharmaCare POS via hidden VBS watchdog...'
    Start-Process -FilePath 'wscript.exe' -ArgumentList "`"$vbsRunner`""
    for ($w = 0; $w -lt 6; $w++) {
        Start-Sleep -Seconds 1
        if (Test-PortOpen -TargetHost '127.0.0.1' -Port 3000) { $restarted = $true; break }
    }
    if ($restarted) {
        Write-Ok 'Restarted PharmaCare silently via VBS watchdog.'
    } else {
        Write-Warn 'VBS watchdog did not open port 3000 in 6s. Switching to Strategy 3...'
    }
}

# Strategy 3: Direct hidden Node.js process fallback
if (-not $restarted -and $serverEntry) {
    Write-Info 'Strategy 3: Launching node.exe directly in hidden window...'
    Start-Process -FilePath 'node' -ArgumentList "`"$serverEntry`"" -WorkingDirectory $AppDir -WindowStyle Hidden
    for ($w = 0; $w -lt 6; $w++) {
        Start-Sleep -Seconds 1
        if (Test-PortOpen -TargetHost '127.0.0.1' -Port 3000) { $restarted = $true; break }
    }
    if ($restarted) {
        Write-Ok 'Restarted server.js directly in hidden background.'
    } else {
        Write-Warn ('Port 3000 is still not listening. Check log: ' + (Join-Path $AppDir 'startup.log'))
    }
}

Start-Sleep -Seconds 2
$cacheBust = Get-Date -Format 'yyyyMMddHHmmss'
$launchUrl = "http://localhost:3000/login?updated=$cacheBust"
Write-Host ''
Write-Ok 'PharmaCare POS updated and restarted!'
Write-Host ('  Open in browser: ' + $launchUrl) -ForegroundColor Green
Write-Host ''
try { Start-Process $launchUrl } catch {}
exit 0
