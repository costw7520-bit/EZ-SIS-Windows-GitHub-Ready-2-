# EZ Student Information System — Windows Installation Guide

This package turns your Google AI Studio **EZ Student Information System** project into a native Windows 10/11 desktop application with both a standard **Setup Installer (`.exe`)** and a **Portable `.exe`**.

## What Was Added for Windows
- **Electron desktop wrapper** (`electron/main.cjs`, `electron/preload.cjs`) using a permanent offline origin (`app://ezsis`) so IndexedDB, localStorage, school logos, and PDF exports work offline with zero open ports or firewall prompts.
- **Data preservation**: Uninstalling or upgrading the app does **not** erase school data (`deleteAppDataOnUninstall: false`).
- **No Gemini API key required**: The source code runs 100% client-side with optional Google Apps Script sync for Google Sheets.
- **Windows app icon** (`build/icon.ico`) generated from your app icon in 16–256px sizes.
- **One-click build scripts**: `Build-Windows-Installer.bat` and `Start-EZ-SIS-Desktop.bat`.
- **Single-instance protection**: Double-clicking the desktop shortcut focuses the existing window instead of opening duplicates.

## How to Build & Install on Windows

### Prerequisites
1. Windows 10 or Windows 11 (64-bit)
2. **Node.js LTS** installed from https://nodejs.org/
3. An internet connection **once** while building the installer (the installed app runs offline afterward)

### Steps
1. Extract this ZIP file to a folder on your Windows PC (for example, `C:\Users\YourName\Desktop\EZ-SIS`).
2. Double-click **`Build-Windows-Installer.bat`**.
3. Wait for the 4 steps to finish (first run downloads Electron and dependencies).
4. When it completes, the **`release\`** folder opens automatically with two files:
   - **`EZ Student Information System-Setup-1.0.0.exe`** — Standard installer (adds Start Menu & Desktop shortcuts, allows choosing install folder).
   - **`EZ Student Information System-Portable-1.0.0.exe`** — Standalone `.exe` that runs without installation (great for USB drives).
5. Run the **Setup `.exe`** to install EZ SIS on your PC.

> **Windows SmartScreen note**: Because the installer is built locally without a paid code-signing certificate, Windows Defender SmartScreen may show *"Windows protected your PC."* Click **More info → Run anyway**.

## Where Your School Data Is Stored
- Student records, grades, health records, and payments are stored locally on the PC at:
  `%APPDATA%\EZ Student Information System\`
- You can open this folder anytime inside the app via **File → Open Data Folder**.
- Tip: Use the app's built-in **Excel / Sync Settings** backup periodically to keep a copy of your data.

## Quick Alternative (Run Without Building an Installer)
- Double-click **`Start-EZ-SIS-Desktop.bat`** to launch the desktop app directly in Electron.

## Troubleshooting
- **`node` is not recognized**: Reinstall Node.js LTS from https://nodejs.org/ and restart your computer or Command Prompt.
- **Build fails during `npm install`**: Make sure you are connected to the internet and not inside a deeply nested OneDrive path (extract to `C:\EZ-SIS\` and try again).
