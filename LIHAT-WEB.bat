@echo off
rem Siapkan Node.js (dipasang di folder pengguna, bukan di seluruh Windows)
set "NODEDIR=%USERPROFILE%\GodotTools\node\node-v26.15.1-win-x64"
if exist "%NODEDIR%\node.exe" set "PATH=%NODEDIR%;%PATH%"
set ASTRO_TELEMETRY_DISABLED=1
cd /d "%~dp0"
where node >nul 2>nul || (echo Node.js tidak ditemukan. Unduh dari nodejs.org, lalu coba lagi. & pause & exit /b 1)
if not exist node_modules call npm install
title Lihat web Adhyaksa
if not exist dist\index.html call npm run build
echo.
echo Web dibuka di browser. Tutup jendela ini untuk berhenti.
echo.
call npm run preview -- --open
pause
