@echo off
setlocal
title EZ Student Information System - Windows Installer Builder
cd /d "%~dp0"

echo ================================================================
echo   EZ Student Information System - Windows Installer Builder
echo ================================================================
echo.

where node >nul 2>nul
if errorlevel 1 (
    echo [ERROR] Node.js is not installed on this PC.
    echo Please download and install Node.js LTS from https://nodejs.org/
    echo Then run this script again.
    echo.
    pause
    exit /b 1
)

echo [1/4] Node.js detected:
node -v
echo.

echo [2/4] Installing dependencies (first run takes a few minutes)...
call npm install
if errorlevel 1 (
    echo.
    echo [INFO] Standard npm install hit a conflict. Retrying with --legacy-peer-deps...
    call npm install --legacy-peer-deps
    if errorlevel 1 (
        echo [ERROR] npm install failed. Check your internet connection and try again.
        pause
        exit /b 1
    )
)
echo.

echo [3/4] Building production web bundle...
call npm run build
if errorlevel 1 (
    echo [ERROR] Vite build failed. See error message above.
    pause
    exit /b 1
)
echo.

echo [4/4] Packaging Windows Setup Installer (.exe) and Portable (.exe)...
call npx electron-builder --win --x64
if errorlevel 1 (
    echo [ERROR] Windows installer packaging failed. See error message above.
    pause
    exit /b 1
)

echo.
echo ================================================================
echo   SUCCESS! Your Windows installers are ready inside "release\"
echo   - EZ Student Information System-Setup-1.0.0.exe  (Installer)
echo   - EZ Student Information System-Portable-1.0.0.exe (No install)
echo ================================================================
echo.
if exist "release" explorer "release"
pause
