# Build Your Windows `.exe` Installer on GitHub Actions

With this package, **GitHub builds the Windows installer for you in the cloud**—you do not need to install Node.js or build anything on your PC.

## Step-by-Step (No Coding Needed)

1. **Create a free GitHub repository**
   - Go to https://github.com/new
   - Name it `ez-student-information-system`
   - Leave it **Private** or **Public**, then click **Create repository**.

2. **Upload this folder's files**
   - Extract this ZIP file first.
   - Open the extracted `EZ-SIS-Windows-Desktop` folder.
   - On your new GitHub repo page, click **uploading an existing file**.
   - **Important:** Make sure hidden folders like **`.github`** are included when you upload (on Windows File Explorer, enable **View → Show → Hidden items** so you can drag `.github` too).
   - Commit the files directly to `main`.

   *(Alternative using Git on Windows)*:
   ```bash
   cd EZ-SIS-Windows-Desktop
   git init
   git add .
   git commit -m "Initial Windows desktop app setup"
   git branch -M main
   git remote add origin https://github.com/YOUR-USERNAME/ez-student-information-system.git
   git push -u origin main
   ```

3. **Download your Windows `.exe` installer**
   - In your GitHub repo, click the **Actions** tab.
   - Open the **Build Windows Installer (.exe)** run (wait ~3–5 minutes for the green checkmark).
   - Scroll to **Artifacts** at the bottom and click **`EZ-SIS-Windows-Installers`**.
   - Unzip the downloaded file to get:
     - **`EZ Student Information System-Setup-1.0.0.exe`** (standard Windows installer with Desktop & Start Menu shortcuts)
     - **`EZ Student Information System-Portable-1.0.0.exe`** (standalone `.exe`, no install needed)

## Optional: Publish a Permanent Release
Push a version tag (for example `v1.0.0`), and GitHub will automatically create a **Releases** page with both `.exe` files attached:
```bash
git tag v1.0.0
git push origin v1.0.0
```

## Notes
- **SmartScreen warning:** Because the `.exe` is unsigned, Windows may display *"Windows protected your PC."* Click **More info → Run anyway**.
- **Offline & no API key needed:** The installed app runs 100% offline with zero Gemini API key required.
- **Data safety:** Student records are saved at `%APPDATA%\EZ Student Information System\` and are preserved when upgrading or uninstalling.
- You can also trigger a fresh build anytime from **Actions → Build Windows Installer (.exe) → Run workflow**.
