@echo off
title PharmaCare POS - System Updater
color 0A

echo ================================================================
echo           PharmaCare POS - 1-Click System Updater
echo ================================================================
echo.

cd /d "C:\PharmaCare" 2>nul || cd /d "%~dp0\.."

:: Preserve local .env safely
set "ENV_BAK=%TEMP%\pharmacare_env_%RANDOM%.bak"
if exist ".env" copy /Y ".env" "%ENV_BAK%" >nul

echo [1/3] Downloading latest software build from repository...
if exist "server.js" if not exist "src" (
    git fetch origin main
    if %ERRORLEVEL% NEQ 0 (
        color 0C
        echo.
        echo [ERROR] Could not connect to build repo. Please check internet connection.
        pause
        exit /b 1
    )
    git reset --hard FETCH_HEAD
) else (
    git pull origin main
    if %ERRORLEVEL% NEQ 0 (
        color 0C
        echo.
        echo [ERROR] Could not pull updates. Please check internet connection.
        pause
        exit /b 1
    )
    echo [1b/3] Installing dependencies and building production bundle...
    call npm install --prefer-offline
    call npm run build
)

if exist "%ENV_BAK%" (
    move /Y "%ENV_BAK%" ".env" >nul
)

echo [2/3] Ensuring portable mongod.exe & reloading PharmaCare services...
if exist "db\mongod.exe" (
    if not exist "data" mkdir "data"
    powershell -NoProfile -Command "try { $t = New-Object Net.Sockets.TcpClient; $a = $t.BeginConnect('127.0.0.1', 27017, $null, $null); if (-not ($a.AsyncWaitHandle.WaitOne(800, $false) -and $t.Connected)) { Start-Process -FilePath '.\db\mongod.exe' -ArgumentList '--dbpath .\data --port 27017 --bind_ip 127.0.0.1' -WindowStyle Hidden }; $t.Close() } catch {}"
)
set "NODE_SKIP_PLATFORM_CHECK=1"
call pm2 reload all 2>nul || call pm2 restart all 2>nul || call pm2 start ecosystem.config.js 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo [WARN] PM2 unavailable; starting node server.js directly...
    if exist "server.js" (
        start "PharmaCare POS" cmd /k "set NODE_SKIP_PLATFORM_CHECK=1&& set PORT=3000&& set HOSTNAME=0.0.0.0&& node server.js"
    ) else if exist ".next\standalone\server.js" (
        start "PharmaCare POS" cmd /k "set NODE_SKIP_PLATFORM_CHECK=1&& set PORT=3000&& set HOSTNAME=0.0.0.0&& node .next\standalone\server.js"
    )
)
call pm2 save >nul 2>&1

echo [3/3] Verifying startup...
call pm2 status 2>nul

echo.
echo ================================================================
echo   SUCCESS: PharmaCare POS has been updated to the latest version!
echo   Access software at: http://localhost:3000 or http://pharmacy.local
echo ================================================================
echo.
pause
