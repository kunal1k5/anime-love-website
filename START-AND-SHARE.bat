@echo off
title Anime Love Website - Share Helper
color 0D

echo.
echo ╔══════════════════════════════════════════════════════╗
echo ║   Anime Love Website - Quick Share                 ║
echo ╚══════════════════════════════════════════════════════╝
echo.
echo This will start the website on your local network.
echo Others on the same WiFi can access it!
echo.
echo Getting your local IP address...
echo.

cd /d "%~dp0"

for /f "tokens=2 delims=:" %%a in ('ipconfig ^| findstr /c:"IPv4 Address"') do (
    set IP=%%a
)

set IP=%IP:~1%

if "%IP%"=="" (
    echo Could not detect IP automatically
    set IP=localhost
)

echo ╔══════════════════════════════════════════════════════╗
echo ║   Share this URL with others:                       ║
echo ║                                                      ║
echo ║   http://%IP%:5000                             ║
echo ║                                                      ║
echo ║   QR Code Page:                                      ║
echo ║   http://%IP%:5000/pages/share.html            ║
echo ╚══════════════════════════════════════════════════════╝
echo.
echo Starting server on port 5000...
echo Press Ctrl+C to stop the server
echo.
echo Opening browser in 3 seconds...
timeout /t 3 /nobreak >nul

start http://localhost:5000/pages/share.html

npx serve -l 5000

pause
