@echo off
:: ============================================================================
::   PHARMACARE POS - WINDOWS 7 SP1 (x64 / x86) GIT-FREE INSTALLER & RUNNER
::   Zero Git required! Downloads directly from public pharmacy-dist ZIP.
::     - VC++ Runtime    : 2015-2019 x64/x86
::     - Node.js         : v20.2.0 portable ZIP + NODE_SKIP_PLATFORM_CHECK=1
::     - MongoDB         : 4.0.28 2008plus-ssl portable mongod.exe (512MB cap)
::     - App Code        : pharmacy-dist main.zip (no Git / MinGit needed)
::     - PowerShell 2.0  : 100% compatible
:: ============================================================================
setlocal EnableDelayedExpansion
title PharmaCare POS - Windows 7 Git-Free Installer
color 0B

:: 1. Auto-Elevate to Administrator if needed (best-effort)
net session >nul 2>&1
if %ERRORLEVEL% NEQ 0 (
    echo.
    echo [INFO] Requesting Administrator privileges...
    powershell -NoProfile -Command "try { Start-Process '%~dpnx0' -Verb RunAs } catch { exit 1 }"
    if %ERRORLEVEL% EQU 0 exit /b
    echo [WARN] Continuing without elevation...
)

set "PHARMACARE_BAT_DIR=%~dp0"
set "NODE_SKIP_PLATFORM_CHECK=1"
setx NODE_SKIP_PLATFORM_CHECK 1 /M >nul 2>&1
setx NODE_SKIP_PLATFORM_CHECK 1 >nul 2>&1

:: Stop any leftover node/mongod from a previous failed attempt
taskkill /F /IM node.exe >nul 2>&1
taskkill /F /IM mongod.exe >nul 2>&1

:: Enable TLS 1.2 in .NET & Windows 7 Schannel BEFORE launching PowerShell
reg add "HKLM\SOFTWARE\Microsoft\.NETFramework\v4.0.30319" /v SchUseStrongCrypto /t REG_DWORD /d 1 /f >nul 2>&1
reg add "HKLM\SOFTWARE\Wow6432Node\Microsoft\.NETFramework\v4.0.30319" /v SchUseStrongCrypto /t REG_DWORD /d 1 /f >nul 2>&1
reg add "HKLM\SYSTEM\CurrentControlSet\Control\SecurityProtocols\SCHANNEL\Protocols\TLS 1.2\Client" /v DisabledByDefault /t REG_DWORD /d 0 /f >nul 2>&1
reg add "HKLM\SYSTEM\CurrentControlSet\Control\SecurityProtocols\SCHANNEL\Protocols\TLS 1.2\Client" /v Enabled /t REG_DWORD /d 1 /f >nul 2>&1

:: 2. Extract embedded PowerShell script (PS 2.0 compatible)
set "PS1=%TEMP%\pharmacare_win7_%RANDOM%.ps1"
powershell -NoProfile -ExecutionPolicy Bypass -Command "$lines = [System.IO.File]::ReadAllLines('%~dpnx0'); $idx = [Array]::IndexOf($lines, ':: ===POWERSHELL_SCRIPT==='); $out = $lines[($idx + 1)..($lines.Length - 1)]; [System.IO.File]::WriteAllLines('%PS1%', $out)"

if not exist "%PS1%" (
    echo [WARN] Could not extract setup script. Trying direct run from current folder...
    cd /d "%~dp0"
    if exist "db\mongod.exe" (
        if not exist "data" mkdir "data"
        start "" /min "db\mongod.exe" --dbpath "data" --port 27017 --bind_ip 127.0.0.1 --wiredTigerCacheSizeGB 0.5
    )
    if exist "server.js" (
        set "PORT=3000"
        set "HOSTNAME=0.0.0.0"
        start "PharmaCare POS" cmd /k node server.js
    ) else if exist ".next\standalone\server.js" (
        set "PORT=3000"
        set "HOSTNAME=0.0.0.0"
        start "PharmaCare POS" cmd /k node .next\standalone\server.js
    )
    pause
    exit /b 0
)

powershell -NoProfile -ExecutionPolicy Bypass -File "%PS1%"
set "EXIT_CODE=%ERRORLEVEL%"
del /q "%PS1%" >nul 2>&1

echo.
echo ============================================================================
echo   Windows 7 Git-Free Setup finished (Code: %EXIT_CODE%).
echo ============================================================================
pause
exit /b 0

:: ===POWERSHELL_SCRIPT===
$ErrorActionPreference = 'Continue'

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

function Write-Ok { param([string]$Text) Write-Host ('     [OK] ' + $Text) -ForegroundColor Green }
function Write-Warn { param([string]$Text) Write-Host ('     [WARN] ' + $Text) -ForegroundColor Red }
function Write-Info { param([string]$Text) Write-Host ('     ... ' + $Text) -ForegroundColor Gray }

function Refresh-EnvPath {
    try {
        $m = [System.Environment]::GetEnvironmentVariable('Path', 'Machine')
        $u = [System.Environment]::GetEnvironmentVariable('Path', 'User')
        $extra = 'C:\nodejs;C:\Program Files\nodejs;C:\PharmaCare\db'
        $env:Path = "$extra;$m;$u"
    } catch {}
}

function Enable-Tls12 {
    try {
        [Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]3072
    } catch {
        try { [Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12 } catch {}
    }
    try {
        $reg4 = 'HKLM:\SOFTWARE\Microsoft\.NETFramework\v4.0.30319'
        if (Test-Path $reg4) { Set-ItemProperty -Path $reg4 -Name 'SchUseStrongCrypto' -Value 1 -Type DWord -Force -ErrorAction SilentlyContinue }
        $reg4wow = 'HKLM:\SOFTWARE\Wow6432Node\Microsoft\.NETFramework\v4.0.30319'
        if (Test-Path $reg4wow) { Set-ItemProperty -Path $reg4wow -Name 'SchUseStrongCrypto' -Value 1 -Type DWord -Force -ErrorAction SilentlyContinue }
    } catch {}
}

function Find-LocalInstaller {
    param([string]$Pattern, [string]$SearchDir)
    $dirs = @($SearchDir, (Join-Path $env:USERPROFILE 'Downloads')) | Select-Object -Unique
    foreach ($d in $dirs) {
        if ($d -and (Test-Path $d)) {
            $found = Get-ChildItem -Path $d -Filter $Pattern -ErrorAction SilentlyContinue | Select-Object -First 1
            if ($found -and $found.Length -gt 10240) { return $found.FullName }
        }
    }
    return $null
}

function Download-FileCompat {
    param([string]$Url, [string]$OutFile, [string]$LocalPattern)

    if ($LocalPattern -and $BatDir) {
        $local = Find-LocalInstaller -Pattern $LocalPattern -SearchDir $BatDir
        if ($local) {
            Write-Ok ('Using local file found next to .bat: ' + $local)
            Copy-Item -Path $local -Destination $OutFile -Force
            return $true
        }
    }

    Enable-Tls12
    # Try Node.js built-in OpenSSL TLS 1.2/1.3 first if node.exe is already installed (bypasses Win7 Schannel limits!)
    if (Get-Command node -ErrorAction SilentlyContinue) {
        try {
            $env:DL_URL = $Url
            $env:DL_OUT = $OutFile
            node -e "
const https = require('https');
const http = require('http');
const fs = require('fs');
function dl(u, dest, left) {
  if (left <= 0) process.exit(1);
  const lib = u.startsWith('https') ? https : http;
  lib.get(u, { headers: { 'User-Agent': 'PharmaCare-Win7' } }, (res) => {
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
            if ((Test-Path $OutFile) -and ((Get-Item $OutFile).Length -gt 10240)) { return $true }
        } catch {}
    }

    try {
        $wc = New-Object System.Net.WebClient
        $wc.Headers.Add('User-Agent', 'Mozilla/5.0 (Windows NT 6.1; Win64; x64)')
        $wc.DownloadFile($Url, $OutFile)
        if ((Test-Path $OutFile) -and ((Get-Item $OutFile).Length -gt 10240)) { return $true }
    } catch {
        Write-Warn ('Download error: ' + $_.Exception.Message)
    }

    try {
        $bits = Start-Process -FilePath 'bitsadmin.exe' -ArgumentList "/transfer PharmaCareDL /download /priority normal `"$Url`" `"$OutFile`"" -Wait -PassThru -NoNewWindow
        if ($bits.ExitCode -eq 0 -and (Test-Path $OutFile) -and ((Get-Item $OutFile).Length -gt 10240)) { return $true }
    } catch {}

    # Final fallback for unpatched Win7 without TLS 1.2: open URL in Chrome/browser and wait for download in Downloads
    if ($LocalPattern) {
        Write-Warn 'Windows 7 TLS 1.2 blocked direct download. Opening link in your browser...'
        Write-Info ('Downloading via browser: ' + $Url)
        try { Start-Process $Url } catch {}
        Write-Info 'Waiting up to 300s for browser download to finish in Downloads...'
        for ($w = 0; $w -lt 150; $w++) {
            Start-Sleep -Seconds 2
            $dlFound = Find-LocalInstaller -Pattern $LocalPattern -SearchDir $BatDir
            if ($dlFound) {
                # Make sure Chrome isn't still writing (.crdownload)
                $cr = Get-ChildItem -Path (Join-Path $env:USERPROFILE 'Downloads') -Filter '*.crdownload' -ErrorAction SilentlyContinue | Select-Object -First 1
                if (-not $cr) {
                    Write-Ok ('Detected browser download: ' + $dlFound)
                    Copy-Item -Path $dlFound -Destination $OutFile -Force
                    return $true
                }
            }
        }
    }

    Write-Warn 'Download timed out or skipped.'
    Write-Info ('Manual URL: ' + $Url)
    return $false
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

    try {
        Add-Type -AssemblyName 'System.IO.Compression.FileSystem' -ErrorAction Stop
        [System.IO.Compression.ZipFile]::ExtractToDirectory($ZipPath, $DestDir)
        return $true
    } catch {}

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
    } catch {
        Write-Warn ('ZIP extract error: ' + $_.Exception.Message)
    }
    return $false
}

function Test-PortOpen {
    param([string]$TargetHost = '127.0.0.1', [int]$Port = 27017)
    try {
        $tcp = New-Object System.Net.Sockets.TcpClient
        $ar = $tcp.BeginConnect($TargetHost, $Port, $null, $null)
        $wait = $ar.AsyncWaitHandle.WaitOne(1000, $false)
        if ($wait -and $tcp.Connected) {
            $tcp.Close()
            return $true
        }
        $tcp.Close()
    } catch {}
    return $false
}

Clear-Host
Write-Header 'PHARMACARE POS - WINDOWS 7 GIT-FREE INSTALLER & RUNNER'

$is64 = $false
try {
    if ($env:PROCESSOR_ARCHITECTURE -eq 'AMD64' -or $env:PROCESSOR_ARCHITEW6432 -eq 'AMD64') { $is64 = $true }
} catch {}

$BatDir = ($env:PHARMACARE_BAT_DIR).TrimEnd('\')
$DefaultInstallDir = 'C:\PharmaCare'

$env:NODE_SKIP_PLATFORM_CHECK = '1'
try { [System.Environment]::SetEnvironmentVariable('NODE_SKIP_PLATFORM_CHECK', '1', 'Machine') } catch {}
try { [System.Environment]::SetEnvironmentVariable('NODE_SKIP_PLATFORM_CHECK', '1', 'User') } catch {}

Refresh-EnvPath

Write-Info ('OS Arch      : ' + $(if ($is64) { '64-bit (x64)' } else { '32-bit (x86)' }))
Write-Info ('Batch Folder : ' + $BatDir)
Write-Info 'Mode         : Git-Free Portable Setup (ZIP-based)'

# ----------------------------------------------------------------------------
# STEP 1: Visual C++ 2015-2019 Redistributable (required by mongod.exe 4.2 & node)
# ----------------------------------------------------------------------------
Write-Step '1/7' 'Checking Visual C++ 2015-2019 Runtime (Required for Node & MongoDB 4.2)'
try {
    $vcDll = Join-Path $env:windir 'System32\vcruntime140.dll'
    $msvcpDll = Join-Path $env:windir 'System32\msvcp140.dll'
    $vc140_1 = Join-Path $env:windir 'System32\vcruntime140_1.dll'
    $ucrtDll = Join-Path $env:windir 'System32\ucrtbase.dll'
    $hasAllVc = (Test-Path $vcDll) -and (Test-Path $msvcpDll) -and (Test-Path $ucrtDll) -and ((-not $is64) -or (Test-Path $vc140_1))
    if ($hasAllVc) {
        Write-Ok 'VC++ 2015-2019 & Universal CRT Runtime already present.'
    } else {
        $vcUrl = if ($is64) { 'https://aka.ms/vs/16/release/vc_redist.x64.exe' } else { 'https://aka.ms/vs/16/release/vc_redist.x86.exe' }
        $vcExe = Join-Path $env:TEMP ("vc_redist_win7_" + (Get-Random) + ".exe")
        Write-Info 'Installing VC++ 2015-2019 Redistributable (needed by MongoDB 4.2)...'
        if (Download-FileCompat -Url $vcUrl -OutFile $vcExe -LocalPattern 'vc_redist*.exe') {
            $pVc = Start-Process -FilePath $vcExe -ArgumentList '/install /quiet /norestart' -Wait -PassThru -NoNewWindow
            Remove-Item $vcExe -Force -ErrorAction SilentlyContinue
            Write-Ok ('VC++ Runtime setup finished (Code: ' + $pVc.ExitCode + ').')
        } else {
            Write-Warn 'VC++ Runtime could not be downloaded. Download manually: https://aka.ms/vs/16/release/vc_redist.x64.exe'
        }
    }
} catch {
    Write-Warn ('VC++ step warning: ' + $_.Exception.Message)
}

# ----------------------------------------------------------------------------
# STEP 2: Node.js v20.2.0 Portable ZIP (Last v20 before KERNEL32.dll break)
# ----------------------------------------------------------------------------
Write-Step '2/7' 'Checking / Installing Node.js v20.2.0 Portable ZIP (Win7 Safe)'
try {
    Refresh-EnvPath
    $needNode = $true
    if (Get-Command node -ErrorAction SilentlyContinue) {
        $vStr = (node -v) 2>$null
        if ($vStr) {
            Write-Ok ('Node.js already installed: ' + $vStr)
            $needNode = $false
        }
    }

    if ($needNode) {
        $nodeUrl = if ($is64) {
            'https://nodejs.org/dist/v20.2.0/node-v20.2.0-win-x64.zip'
        } else {
            'https://nodejs.org/dist/v18.16.0/node-v18.16.0-win-x86.zip'
        }
        $nodeZip = Join-Path $env:TEMP 'node-win7.zip'
        $nodeTemp = Join-Path $env:TEMP 'node_win7_extract'
        $nodeTarget = 'C:\nodejs'

        if (Download-FileCompat -Url $nodeUrl -OutFile $nodeZip -LocalPattern 'node-v*.zip') {
            if (Test-Path $nodeTemp) { Remove-Item $nodeTemp -Recurse -Force -ErrorAction SilentlyContinue }
            if (Extract-ZipPS2 -ZipPath $nodeZip -DestDir $nodeTemp) {
                $inner = Get-ChildItem -Path $nodeTemp | Where-Object { $_.PSIsContainer } | Select-Object -First 1
                if ($inner) {
                    if (Test-Path $nodeTarget) { Remove-Item $nodeTarget -Recurse -Force -ErrorAction SilentlyContinue }
                    Move-Item -Path $inner.FullName -Destination $nodeTarget -Force
                    try {
                        $curPath = [System.Environment]::GetEnvironmentVariable('Path', 'Machine')
                        if ($curPath -notlike "*$nodeTarget*") {
                            [System.Environment]::SetEnvironmentVariable('Path', "$nodeTarget;$curPath", 'Machine')
                        }
                    } catch {}
                    Refresh-EnvPath
                    Write-Ok ('Node.js ready at C:\nodejs: ' + ((node -v) 2>$null))
                }
            }
            Remove-Item $nodeZip -Force -ErrorAction SilentlyContinue
            Remove-Item $nodeTemp -Recurse -Force -ErrorAction SilentlyContinue
        }
    }
} catch {
    Write-Warn ('Node.js step warning: ' + $_.Exception.Message)
}

# ----------------------------------------------------------------------------
# STEP 3: Portable mongod.exe (MongoDB 4.2.24 - Wire Version 8 for Mongoose 8)
# ----------------------------------------------------------------------------
Write-Step '3/7' 'Checking / Installing Portable mongod.exe (MongoDB 4.2.24)'
try {
    $batHasApp = (Test-Path (Join-Path $BatDir 'server.js')) -or
                 (Test-Path (Join-Path $BatDir '.next\standalone\server.js')) -or
                 (Test-Path (Join-Path $BatDir 'package.json'))
    $mongoTargetDir = if ($batHasApp) { $BatDir } else { $DefaultInstallDir }
    $dbBinDir = Join-Path $mongoTargetDir 'db'
    $dbDataDir = Join-Path $mongoTargetDir 'data'
    $localMongod = Join-Path $dbBinDir 'mongod.exe'
    if (-not (Test-Path $dbBinDir)) { New-Item -ItemType Directory -Path $dbBinDir -Force | Out-Null }
    if (-not (Test-Path $dbDataDir)) { New-Item -ItemType Directory -Path $dbDataDir -Force | Out-Null }

    # Stop ANY process listening on port 27017 or named mongod* so 4.2.24 can bind cleanly
    try {
        Get-Service -Name '*Mongo*' -ErrorAction SilentlyContinue | ForEach-Object {
            if ($_.Status -eq 'Running') { Stop-Service -Name $_.Name -Force -ErrorAction SilentlyContinue }
            Set-Service -Name $_.Name -StartupType Disabled -ErrorAction SilentlyContinue
        }
    } catch {}
    try { cmd /c 'taskkill /F /IM mongod.exe >nul 2>&1' } catch {}
    try {
        $netLines = cmd /c 'netstat -ano | findstr :27017'
        foreach ($nl in $netLines) {
            if ($nl -match '\s+(\d+)\s*$') {
                $pid27017 = $Matches[1]
                if ($pid27017 -and $pid27017 -ne '0') {
                    cmd /c "taskkill /F /PID $pid27017 >nul 2>&1"
                }
            }
        }
    } catch {}
    Start-Sleep -Seconds 1

    $needMongoDownload = $false
    if (-not (Test-Path $localMongod)) {
        $needMongoDownload = $true
    } else {
        $verOut = (& $localMongod --version 2>$null) -join ' '
        if ($LASTEXITCODE -ne 0 -or -not $verOut) {
            Write-Warn 'Existing mongod.exe cannot start on this Windows 7 system (likely 4.2 2012plus build). Switching to Win7-native MongoDB 4.0.28 (2008plus-ssl)...'
            $needMongoDownload = $true
        } else {
            Write-Info ('Existing mongod.exe version: ' + ($verOut -split "`n")[0])
        }
    }

    if ($needMongoDownload) {
        if (-not $is64) {
            Write-Warn 'MongoDB requires 64-bit Windows 7. Skipping local mongod.exe on 32-bit OS.'
        } else {
            $randTag = Get-Random
            $mongoUrl = 'https://fastdl.mongodb.org/win32/mongodb-win32-x86_64-2008plus-ssl-4.0.28.zip'
            $mongoZip = Join-Path $env:TEMP ("mongodb-4.0.28-$randTag.zip")
            $mongoTemp = Join-Path $env:TEMP ("mongodb_win7_extract_$randTag")
            if (Download-FileCompat -Url $mongoUrl -OutFile $mongoZip -LocalPattern 'mongodb-*4.0*.zip') {
                if (Test-Path $mongoTemp) { Remove-Item $mongoTemp -Recurse -Force -ErrorAction SilentlyContinue }
                if (Extract-ZipPS2 -ZipPath $mongoZip -DestDir $mongoTemp) {
                    $foundMongod = Get-ChildItem -Path $mongoTemp -Recurse -Filter 'mongod.exe' -ErrorAction SilentlyContinue | Select-Object -First 1
                    if ($foundMongod) {
                        Get-ChildItem -Path $dbBinDir -Include '*.exe','*.dll' -ErrorAction SilentlyContinue | Remove-Item -Force -ErrorAction SilentlyContinue
                        Copy-Item -Path $foundMongod.FullName -Destination $localMongod -Force
                        Get-ChildItem -Path $foundMongod.DirectoryName -Filter '*.dll' -ErrorAction SilentlyContinue | ForEach-Object {
                            Copy-Item -Path $_.FullName -Destination (Join-Path $dbBinDir $_.Name) -Force
                            Unblock-FileWin7 -FilePath (Join-Path $dbBinDir $_.Name)
                        }
                        Unblock-FileWin7 -FilePath $localMongod
                        $newVer = (& $localMongod --version 2>$null) -join ' '
                        Write-Ok ('Portable mongod.exe ready: ' + ($newVer -split "`n")[0])
                    }
                }
                Remove-Item $mongoZip -Force -ErrorAction SilentlyContinue
                Remove-Item $mongoTemp -Recurse -Force -ErrorAction SilentlyContinue
            }
        }
    } else {
        Write-Ok ('Portable mongod.exe already present: ' + $localMongod)
    }

    if (Test-PortOpen -TargetHost '127.0.0.1' -Port 27017) {
        Write-Ok 'MongoDB is already listening on port 27017.'
    } elseif (Test-Path $localMongod) {
        Write-Info 'Starting portable mongod.exe (512MB RAM cache cap)...'
        $mongoLog = Join-Path $mongoTargetDir 'mongod.log'
        Start-Process -FilePath $localMongod -ArgumentList "--dbpath `"$dbDataDir`" --port 27017 --bind_ip 127.0.0.1 --wiredTigerCacheSizeGB 0.5 --logpath `"$mongoLog`"" -WindowStyle Hidden
        Start-Sleep -Seconds 4
        if (-not (Test-PortOpen -TargetHost '127.0.0.1' -Port 27017)) {
            Write-Warn 'mongod did not bind 27017 on old data folder; moving old data to data_old_backup and starting clean...'
            try { cmd /c 'taskkill /F /IM mongod.exe >nul 2>&1' } catch {}
            Start-Sleep -Seconds 1
            $bakDir = Join-Path $mongoTargetDir ('data_old_' + (Get-Date -Format 'yyyyMMdd_HHmmss'))
            try { Rename-Item -Path $dbDataDir -NewName (Split-Path -Leaf $bakDir) -Force -ErrorAction SilentlyContinue } catch {}
            if (-not (Test-Path $dbDataDir)) { New-Item -ItemType Directory -Path $dbDataDir -Force | Out-Null }
            Start-Process -FilePath $localMongod -ArgumentList "--dbpath `"$dbDataDir`" --port 27017 --bind_ip 127.0.0.1 --wiredTigerCacheSizeGB 0.5 --logpath `"$mongoLog`"" -WindowStyle Hidden
            Start-Sleep -Seconds 4
        }
        if (Test-PortOpen -TargetHost '127.0.0.1' -Port 27017) {
            Write-Ok 'Portable mongod.exe 4.2.24 running on 127.0.0.1:27017.'
        } else {
            Write-Warn ('mongod.exe failed to open port 27017. Check log: ' + $mongoLog)
        }
    }
} catch {
    Write-Warn ('MongoDB step warning: ' + $_.Exception.Message)
}

# ----------------------------------------------------------------------------
# STEP 4: Download PharmaCare Standalone ZIP (Git-Free from pharmacy-dist)
# ----------------------------------------------------------------------------
Write-Step '4/7' 'Downloading PharmaCare Standalone Package (Git-Free)'
$AppDir = $DefaultInstallDir
try {
    $batHasApp = (Test-Path (Join-Path $BatDir 'server.js')) -or
                 (Test-Path (Join-Path $BatDir '.next\standalone\server.js')) -or
                 (Test-Path (Join-Path $BatDir 'package.json'))

    if ($batHasApp) {
        $AppDir = $BatDir
        Write-Ok ('Using PharmaCare code in current folder: ' + $AppDir)
    } elseif ((Test-Path (Join-Path $AppDir 'server.js')) -and (Test-Path (Join-Path $AppDir 'node_modules'))) {
        Write-Ok ('Existing PharmaCare installation found at ' + $AppDir + ' — skipping re-download.')
        Write-Info 'To update to a newer release later, run UPDATE-PHARMACARE-WIN7.bat.'
    } else {
        if (-not (Test-Path $AppDir)) { New-Item -ItemType Directory -Path $AppDir -Force | Out-Null }
        $repoZip = Join-Path $env:TEMP 'pharmacy-dist-main.zip'
        $repoTemp = Join-Path $env:TEMP 'pharmacy_dist_extract'
        $distZipUrl = 'https://github.com/anassarfraz/pharmacy-dist/archive/refs/heads/main.zip'
        if (Download-FileCompat -Url $distZipUrl -OutFile $repoZip -LocalPattern 'pharmacy-dist*.zip') {
            if (Test-Path $repoTemp) { Remove-Item $repoTemp -Recurse -Force -ErrorAction SilentlyContinue }
            Write-Info 'Extracting PharmaCare standalone package (please wait)...'
            if (Extract-ZipPS2 -ZipPath $repoZip -DestDir $repoTemp) {
                $sub = Get-ChildItem -Path $repoTemp | Where-Object { $_.PSIsContainer } | Select-Object -First 1
                if ($sub) {
                    cmd /c "robocopy `"$($sub.FullName)`" `"$AppDir`" /E /IS /IT /NFL /NDL /NJH /NJS /NC /NS /NP >nul"
                    if (Test-Path (Join-Path $AppDir 'server.js')) {
                        Write-Ok 'Extracted pharmacy-dist ZIP into C:\PharmaCare (server.js verified).'
                    } else {
                        Copy-Item -Path (Join-Path $sub.FullName '*') -Destination $AppDir -Recurse -Force
                        Write-Ok 'Extracted pharmacy-dist ZIP into C:\PharmaCare.'
                    }
                }
            }
            Remove-Item $repoZip -Force -ErrorAction SilentlyContinue
            Remove-Item $repoTemp -Recurse -Force -ErrorAction SilentlyContinue
        }
    }

    # Copy UPDATE-PHARMACARE-WIN7.bat into AppDir if present next to installer
    $localUpdater = Join-Path $BatDir 'UPDATE-PHARMACARE-WIN7.bat'
    if ((Test-Path $localUpdater) -and ($BatDir -ne $AppDir)) {
        Copy-Item -Path $localUpdater -Destination (Join-Path $AppDir 'UPDATE-PHARMACARE-WIN7.bat') -Force
    }
} catch {
    Write-Warn ('Code step warning: ' + $_.Exception.Message)
}

if (Test-Path $AppDir) { Set-Location $AppDir }

# ----------------------------------------------------------------------------
# STEP 5: Configure .env & Seed Super Admin
# ----------------------------------------------------------------------------
Write-Step '5/7' 'Configuring .env & Super Admin'
try {
    $envPath = Join-Path $AppDir '.env'
    if (-not (Test-Path $envPath)) {
        $bytes = New-Object byte[] 32
        (New-Object System.Security.Cryptography.RNGCryptoServiceProvider).GetBytes($bytes)
        $secret = [Convert]::ToBase64String($bytes)
        $envLines = @(
            'NODE_ENV=production',
            'PORT=3000',
            'HOSTNAME=0.0.0.0',
            'MONGODB_URI=mongodb://127.0.0.1:27017/pharmacy',
            "NEXTAUTH_SECRET=$secret",
            'PHARMACARE_LICENSE_SALT=PHARMACARE_SECRET_MASTER_SALT_2026'
        ) -join "`r`n"
        Set-Content -Path $envPath -Value $envLines -Force
        Write-Ok 'Created .env configuration.'
    } else {
        $existingLines = Get-Content -Path $envPath | Where-Object { $_ -notmatch '^\s*(NEXTAUTH_URL|AUTH_URL|NEXT_PUBLIC_APP_URL)=http://(localhost|127\.0\.0\.1)' }
        if (-not ($existingLines -match '^\s*HOSTNAME=')) { $existingLines += 'HOSTNAME=0.0.0.0' }
        Set-Content -Path $envPath -Value $existingLines -Force
        Write-Ok 'Preserved existing .env (LAN-ready).'
    }

    if (Get-Command node -ErrorAction SilentlyContinue) {
        # Ensure mongod is listening on 27017 before seeding
        $mongoReady = Test-PortOpen -TargetHost '127.0.0.1' -Port 27017
        if (-not $mongoReady -and (Test-Path (Join-Path $AppDir 'db\mongod.exe'))) {
            Write-Info 'Waiting for MongoDB (port 27017)...'
            for ($m = 0; $m -lt 10; $m++) {
                Start-Sleep -Seconds 1
                if (Test-PortOpen -TargetHost '127.0.0.1' -Port 27017) { $mongoReady = $true; break }
            }
        }
        $seedJs = Join-Path $AppDir '_pharmacare_seed_sa.js'
        $seedCode = @'
const fs = require('fs');
const path = require('path');
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const appDir = process.env.PHARMACARE_INSTALL_DIR || '.';
const envPath = path.join(appDir, '.env');
if (fs.existsSync(envPath)) {
  for (const line of fs.readFileSync(envPath, 'utf8').split(/\r?\n/)) {
    const m = line.match(/^\s*([^#=]+?)\s*=\s*(.*)\s*$/);
    if (m && !process.env[m[1]]) process.env[m[1]] = m[2];
  }
}
const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/pharmacy';
mongoose.connect(uri, { serverSelectionTimeoutMS: 8000 }).then(async () => {
  const users = mongoose.connection.db.collection('users');
  const existing = await users.findOne({ role: 'superadmin' });
  if (!existing) {
    await users.insertOne({
      name: 'Super Administrator',
      email: 'superadmin@pharmacare.com',
      password: bcrypt.hashSync('superadmin123', 10),
      role: 'superadmin',
      isActive: true,
      createdAt: new Date(),
      updatedAt: new Date()
    });
    console.log('SUPERADMIN_CREATED');
  } else {
    console.log('SUPERADMIN_EXISTS: ' + existing.email);
  }
  await mongoose.disconnect();
  process.exit(0);
}).catch((err) => {
  console.error('SEED_ERROR:', err.message);
  process.exit(1);
});
'@
        Set-Content -Path $seedJs -Value $seedCode -Force
        $env:PHARMACARE_INSTALL_DIR = $AppDir
        $env:NODE_PATH = (Join-Path $AppDir 'node_modules')
        $env:NODE_SKIP_PLATFORM_CHECK = '1'
        Push-Location $AppDir
        cmd /c "set `"NODE_SKIP_PLATFORM_CHECK=1`" && node `"$seedJs`""
        Pop-Location
        Remove-Item $seedJs -Force -ErrorAction SilentlyContinue
    }
} catch {
    Write-Warn ('Env/Seed warning: ' + $_.Exception.Message)
}

# ----------------------------------------------------------------------------
# STEP 6: Firewall (netsh advfirewall)
# ----------------------------------------------------------------------------
Write-Step '6/7' 'Opening Windows 7 Firewall Port 3000'
try {
    cmd /c 'netsh advfirewall firewall add rule name="PharmaCare App (Port 3000)" dir=in action=allow protocol=TCP localport=3000 >nul 2>&1'
    Write-Ok 'Firewall rule added for TCP port 3000.'
} catch {}

# ----------------------------------------------------------------------------
# STEP 7: Boot Auto-Start + Desktop Shortcuts + Launch Server
# ----------------------------------------------------------------------------
Write-Step '7/7' 'Configuring Boot Auto-Start & Starting PharmaCare POS'
try {
    $nodeBin = 'C:\nodejs'
    try {
        $nodeCmd = Get-Command node -ErrorAction SilentlyContinue
        if ($nodeCmd) { $nodeBin = Split-Path -Parent $nodeCmd.Source }
    } catch {}

    if (Test-Path $localMongod) { Unblock-FileWin7 -FilePath $localMongod }
    if (Test-Path 'C:\nodejs\node.exe') { Unblock-FileWin7 -FilePath 'C:\nodejs\node.exe' }

    $startBatPath = Join-Path $AppDir 'start-win7.bat'
    $startBatLines = @(
        '@echo off',
        'setlocal',
        "set `"PATH=$nodeBin;%PATH%`"",
        'set "NODE_SKIP_PLATFORM_CHECK=1"',
        'set "PORT=3000"',
        'set "HOSTNAME=0.0.0.0"',
        "cd /d `"$AppDir`"",
        ':WATCHDOG_LOOP',
        'if exist "updating.flag" (',
        '    ping -n 3 127.0.0.1 >nul',
        '    goto WATCHDOG_LOOP',
        ')',
        'if exist "%~dp0db\mongod.exe" (',
        '    if not exist "%~dp0data" mkdir "%~dp0data"',
        '    netstat -ano | findstr :27017 | findstr LISTENING >nul 2>&1',
        '    if %ERRORLEVEL% NEQ 0 (',
        '        start "" /min "%~dp0db\mongod.exe" --dbpath "%~dp0data" --port 27017 --bind_ip 127.0.0.1 --wiredTigerCacheSizeGB 0.5 --logpath "%~dp0db\mongod.log"',
        '        ping -n 5 127.0.0.1 >nul',
        '        netstat -ano | findstr :27017 | findstr LISTENING >nul 2>&1',
        '        if %ERRORLEVEL% NEQ 0 (',
        '            echo [%DATE% %TIME%] mongod failed on 27017, attempting --repair... >> "%~dp0startup.log"',
        '            "%~dp0db\mongod.exe" --dbpath "%~dp0data" --repair --logpath "%~dp0db\mongod.log" >nul 2>&1',
        '            start "" /min "%~dp0db\mongod.exe" --dbpath "%~dp0data" --port 27017 --bind_ip 127.0.0.1 --wiredTigerCacheSizeGB 0.5 --logpath "%~dp0db\mongod.log"',
        '            ping -n 5 127.0.0.1 >nul',
        '        )',
        '    )',
        ')',
        'netstat -ano | findstr :3000 | findstr LISTENING >nul 2>&1',
        'if %ERRORLEVEL% EQU 0 (',
        '    ping -n 10 127.0.0.1 >nul',
        '    goto WATCHDOG_LOOP',
        ')',
        'echo [%DATE% %TIME%] Starting PharmaCare server... >> "%~dp0startup.log"',
        'if exist "%~dp0server.js" (',
        '    node "%~dp0server.js" >> "%~dp0startup.log" 2>&1',
        ') else if exist "%~dp0.next\standalone\server.js" (',
        '    node "%~dp0.next\standalone\server.js" >> "%~dp0startup.log" 2>&1',
        ') else if exist "%~dp0package.json" (',
        '    call npm run start >> "%~dp0startup.log" 2>&1',
        ')',
        'echo [%DATE% %TIME%] Server stopped. Restarting in 3s... >> "%~dp0startup.log"',
        'ping -n 4 127.0.0.1 >nul',
        'goto WATCHDOG_LOOP'
    ) -join "`r`n"
    Set-Content -Path $startBatPath -Value $startBatLines -Encoding ASCII -Force
    Unblock-FileWin7 -FilePath $startBatPath

    $vbsAppPath = Join-Path $AppDir 'Start-PharmaCare-Background.vbs'
    $vbsContent = "Set WshShell = CreateObject(`"WScript.Shell`")`r`nWshShell.Run `"`"`"$startBatPath`"`"`", 0, False"
    Set-Content -Path $vbsAppPath -Value $vbsContent -Force
    Unblock-FileWin7 -FilePath $vbsAppPath

    $startupDir = [System.Environment]::GetFolderPath('Startup')
    if ($startupDir) {
        $oldSetupVbs = Join-Path $startupDir 'Start-PharmaCare.vbs'
        if (Test-Path $oldSetupVbs) { Remove-Item $oldSetupVbs -Force -ErrorAction SilentlyContinue }
        $startupVbs = Join-Path $startupDir 'Start-PharmaCare-Background.vbs'
        Set-Content -Path $startupVbs -Value $vbsContent -Force
        Unblock-FileWin7 -FilePath $startupVbs
    }
    try {
        cmd /c "schtasks /create /tn `"PharmaCarePOS_AutoStart`" /tr `"wscript.exe `\`"$vbsAppPath`\`"`" /sc ONLOGON /rl HIGHEST /f >nul 2>&1"
        if (Test-Path $localMongod) {
            $mongoStartCmd = "`"$localMongod`" --dbpath `"$dbDataDir`" --port 27017 --bind_ip 127.0.0.1 --wiredTigerCacheSizeGB 0.5 --logpath `"$(Join-Path $AppDir 'db\mongod.log')`""
            $mongoVbsPath = Join-Path $AppDir 'Start-MongoDB-Background.vbs'
            $mongoVbsContent = "Set WshShell = CreateObject(`"WScript.Shell`")`r`nWshShell.Run `"`"`"$localMongod`"`" --dbpath `"`"$dbDataDir`"`" --port 27017 --bind_ip 127.0.0.1 --wiredTigerCacheSizeGB 0.5 --logpath `"`"$(Join-Path $AppDir 'db\mongod.log')`"`"`", 0, False"
            Set-Content -Path $mongoVbsPath -Value $mongoVbsContent -Force
            Unblock-FileWin7 -FilePath $mongoVbsPath
            cmd /c "schtasks /create /tn `"PharmaCare_MongoDB_AutoStart`" /tr `"wscript.exe `\`"$mongoVbsPath`\`"`" /sc ONLOGON /rl HIGHEST /f >nul 2>&1"
        }
    } catch {}
    Write-Ok 'Auto-start on Windows restart configured (Startup folder + Task Scheduler).'

    try {
        $desktopDir = [System.Environment]::GetFolderPath('Desktop')
        $ws = New-Object -ComObject WScript.Shell
        $sc1 = $ws.CreateShortcut((Join-Path $desktopDir 'PharmaCare POS.lnk'))
        $sc1.TargetPath = 'http://localhost:3000/login'
        $sc1.Save()
        $updaterTarget = Join-Path $AppDir 'UPDATE-PHARMACARE-WIN7.bat'
        if (Test-Path $updaterTarget) {
            $sc2 = $ws.CreateShortcut((Join-Path $desktopDir 'Update PharmaCare (Win7).lnk'))
            $sc2.TargetPath = $updaterTarget
            $sc2.WorkingDirectory = $AppDir
            $sc2.Save()
        }
        Write-Ok 'Desktop shortcuts created.'
    } catch {}
} catch {
    Write-Warn ('Auto-start setup warning: ' + $_.Exception.Message)
}

$started = $false
$env:NODE_SKIP_PLATFORM_CHECK = '1'
$env:PORT = '3000'
$env:HOSTNAME = '0.0.0.0'
$serverEntry = if (Test-Path (Join-Path $AppDir 'server.js')) { Join-Path $AppDir 'server.js' } elseif (Test-Path (Join-Path $AppDir '.next\standalone\server.js')) { Join-Path $AppDir '.next\standalone\server.js' } else { '' }
try {
    # Strategy 1: Try PM2 if installed, then verify port 3000 actually opens
    $pm2Used = $false
    try {
        if (Get-Command pm2 -ErrorAction SilentlyContinue) {
            $pm2Home = Join-Path $AppDir '.pm2'
            $env:PM2_HOME = $pm2Home
            if (Test-Path (Join-Path $AppDir 'ecosystem.config.js')) {
                Write-Info 'Strategy 1: Attempting background start via PM2...'
                cmd /c "set `"PM2_HOME=$pm2Home`" && set `"NODE_SKIP_PLATFORM_CHECK=1`" && pm2 delete pharmacare-pos 2>nul & pm2 start ecosystem.config.js --update-env && pm2 save --force"
                if ($LASTEXITCODE -eq 0) {
                    for ($w = 0; $w -lt 6; $w++) {
                        Start-Sleep -Seconds 1
                        if (Test-PortOpen -TargetHost '127.0.0.1' -Port 3000) { $pm2Used = $true; $started = $true; break }
                    }
                }
                if (-not $pm2Used) {
                    Write-Warn 'PM2 did not open port 3000 (Win7 fallback triggered). Cleaning up PM2 and switching to Strategy 2...'
                    try { cmd /c "set `"PM2_HOME=$pm2Home`" && pm2 kill >nul 2>&1" } catch {}
                } else {
                    Write-Ok 'Started PharmaCare silently via PM2 (port 3000 verified).'
                }
            }
        }
    } catch {}

    # Strategy 2: Hidden VBS Watchdog (start-win7.bat auto-restart loop, zero CMD window)
    if (-not $started -and (Test-Path $vbsAppPath)) {
        Write-Info 'Strategy 2: Starting PharmaCare via hidden VBS watchdog...'
        Start-Process -FilePath 'wscript.exe' -ArgumentList "`"$vbsAppPath`""
        for ($w = 0; $w -lt 6; $w++) {
            Start-Sleep -Seconds 1
            if (Test-PortOpen -TargetHost '127.0.0.1' -Port 3000) { $started = $true; break }
        }
        if ($started) {
            Write-Ok 'Started PharmaCare silently in background via VBS watchdog (no CMD window).'
        } else {
            Write-Warn 'VBS watchdog did not open port 3000 in 6s. Switching to Strategy 3...'
        }
    }

    # Strategy 3: Direct hidden Node.js process fallback
    if (-not $started -and $serverEntry) {
        Write-Info 'Strategy 3: Launching node.exe directly in hidden window...'
        Start-Process -FilePath 'node' -ArgumentList "`"$serverEntry`"" -WorkingDirectory $AppDir -WindowStyle Hidden
        for ($w = 0; $w -lt 6; $w++) {
            Start-Sleep -Seconds 1
            if (Test-PortOpen -TargetHost '127.0.0.1' -Port 3000) { $started = $true; break }
        }
        if ($started) {
            Write-Ok 'Started server.js directly in hidden background.'
        } else {
            Write-Warn ('Port 3000 is still not listening. Check log: ' + (Join-Path $AppDir 'startup.log'))
        }
    }
} catch {
    Write-Warn ('Launch warning: ' + $_.Exception.Message)
}

Write-Header 'WINDOWS 7 GIT-FREE SETUP COMPLETE'
Write-Host '  App Folder   : ' -NoNewline; Write-Host $AppDir -ForegroundColor White
Write-Host '  Login URL    : ' -NoNewline; Write-Host 'http://localhost:3000/login' -ForegroundColor Green
Write-Host '  Super Admin  : ' -NoNewline; Write-Host 'superadmin@pharmacare.com / superadmin123' -ForegroundColor Cyan
Write-Host ''

if ($started) {
    Start-Sleep -Seconds 2
    try { Start-Process 'http://localhost:3000/login' } catch {}
}
