@echo off
title PharmaCare POS - Background Runner
cd /d "C:\PharmaCare" || cd /d "%~dp0\.."

:: Check if PM2 is available
where pm2 >nul 2>nul
if %ERRORLEVEL% EQU 0 (
    pm2 start ecosystem.config.js 2>nul || pm2 start npm --name "pharmacare-pos" -- start
    exit /b 0
)

:: Fallback if PM2 is not installed
set NODE_ENV=production
set PORT=3000
start "" /B npm start
start "" /B caddy run --config Caddyfile 2>nul
