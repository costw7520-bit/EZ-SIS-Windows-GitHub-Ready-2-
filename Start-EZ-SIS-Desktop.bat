@echo off
setlocal
title EZ Student Information System - Desktop Launcher
cd /d "%~dp0"

where node >nul 2>nul
if errorlevel 1 (
    echo [ERROR] Node.js is not installed. Please install Node.js LTS from https://nodejs.org/
    pause
    exit /b 1
)

if not exist "node_modules" (
    echo Installing dependencies...
    call npm install || call npm install --legacy-peer-deps
    if errorlevel 1 (
        pause
        exit /b 1
    )
)

echo Building and launching EZ Student Information System...
call npm run electron:dev
