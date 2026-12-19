const { app, BrowserWindow, Menu, protocol, shell, dialog } = require('electron');
const path = require('path');
const fs = require('fs');

const APP_SCHEME = 'app';
const APP_HOST = 'ezsis';
const APP_ORIGIN = `${APP_SCHEME}://${APP_HOST}`;
const DIST_DIR = path.join(__dirname, '..', 'dist');

// Register a permanent secure origin so IndexedDB, localStorage, and root-relative
// asset paths (/assets/..., /icon.svg) persist across every restart with zero open ports.
protocol.registerSchemesAsPrivileged([
  {
    scheme: APP_SCHEME,
    privileges: {
      standard: true,
      secure: true,
      supportFetchAPI: true,
      corsEnabled: true,
      stream: true,
    },
  },
]);

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
  '.webmanifest': 'application/manifest+json',
};

function getMimeType(filePath) {
  return MIME_TYPES[path.extname(filePath).toLowerCase()] || 'application/octet-stream';
}

function registerAppProtocol() {
  protocol.handle(APP_SCHEME, async (request) => {
    try {
      const url = new URL(request.url);
      let reqPath = decodeURIComponent(url.pathname);
      if (reqPath === '/' || reqPath === '') {
        reqPath = '/index.html';
      }

      const resolvedDist = path.resolve(DIST_DIR);
      let targetPath = path.resolve(resolvedDist, '.' + reqPath);

      // Guard against directory traversal
      if (!targetPath.startsWith(resolvedDist + path.sep) && targetPath !== resolvedDist) {
        return new Response('Forbidden', { status: 403 });
      }

      // Fall back to index.html for SPA routes without file extension
      if (!fs.existsSync(targetPath) || fs.statSync(targetPath).isDirectory()) {
        if (!path.extname(reqPath)) {
          targetPath = path.join(resolvedDist, 'index.html');
        } else {
          return new Response('Not Found', { status: 404 });
        }
      }

      const data = await fs.promises.readFile(targetPath);
      return new Response(data, {
        status: 200,
        headers: {
          'Content-Type': getMimeType(targetPath),
          'Cache-Control': 'no-cache',
        },
      });
    } catch (err) {
      return new Response('Internal Server Error', { status: 500 });
    }
  });
}

let mainWindow = null;

function buildMenu() {
  const template = [
    {
      label: 'File',
      submenu: [
        {
          label: 'Print Current View...',
          accelerator: 'CmdOrCtrl+P',
          click: () => {
            if (mainWindow) mainWindow.webContents.print({ printBackground: true });
          },
        },
        {
          label: 'Open Data Folder',
          click: () => {
            shell.openPath(app.getPath('userData'));
          },
        },
        { type: 'separator' },
        { role: 'quit', label: 'Exit' },
      ],
    },
    {
      label: 'Edit',
      submenu: [
        { role: 'undo' },
        { role: 'redo' },
        { type: 'separator' },
        { role: 'cut' },
        { role: 'copy' },
        { role: 'paste' },
        { role: 'selectAll' },
      ],
    },
    {
      label: 'View',
      submenu: [
        { role: 'reload' },
        { role: 'forceReload' },
        { type: 'separator' },
        { role: 'resetZoom' },
        { role: 'zoomIn' },
        { role: 'zoomOut' },
        { type: 'separator' },
        { role: 'togglefullscreen' },
      ],
    },
    {
      label: 'Help',
      submenu: [
        {
          label: 'About EZ Student Information System',
          click: () => {
            dialog.showMessageBox(mainWindow, {
              type: 'info',
              title: 'About EZ Student Information System',
              message: 'EZ Student Information System',
              detail:
                `Version ${app.getVersion()}\n` +
                `Offline desktop application for Ethiopian KG, Primary, and Middle-Level schools.\n\n` +
                `Data folder: ${app.getPath('userData')}`,
            });
          },
        },
      ],
    },
  ];
  Menu.setApplicationMenu(Menu.buildFromTemplate(template));
}

function createWindow() {
  const iconPath = path.join(__dirname, '..', 'build', 'icon.ico');

  mainWindow = new BrowserWindow({
    width: 1366,
    height: 860,
    minWidth: 960,
    minHeight: 640,
    title: 'EZ Student Information System',
    backgroundColor: '#060E22',
    icon: fs.existsSync(iconPath) ? iconPath : undefined,
    show: false,
    webPreferences: {
      preload: path.join(__dirname, 'preload.cjs'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
      spellcheck: false,
    },
  });

  mainWindow.once('ready-to-show', () => {
    mainWindow.show();
  });

  // Open external links in default Windows browser instead of inside the app window
  mainWindow.webContents.setWindowOpenHandler(({ url }) => {
    if (url.startsWith('http://') || url.startsWith('https://')) {
      shell.openExternal(url);
      return { action: 'deny' };
    }
    return { action: 'allow' };
  });

  mainWindow.webContents.on('will-navigate', (event, url) => {
    if (!url.startsWith(APP_ORIGIN) && (url.startsWith('http://') || url.startsWith('https://'))) {
      event.preventDefault();
      shell.openExternal(url);
    }
  });

  mainWindow.loadURL(`${APP_ORIGIN}/index.html`);

  mainWindow.on('closed', () => {
    mainWindow = null;
  });
}

// Keep a single running instance so double-clicking the shortcut focuses the open app
const gotLock = app.requestSingleInstanceLock();
if (!gotLock) {
  app.quit();
} else {
  app.on('second-instance', () => {
    if (mainWindow) {
      if (mainWindow.isMinimized()) mainWindow.restore();
      mainWindow.focus();
    }
  });

  app.whenReady().then(() => {
    app.setAppUserModelId('com.ezsis.desktop');
    registerAppProtocol();
    buildMenu();
    createWindow();

    app.on('activate', () => {
      if (BrowserWindow.getAllWindows().length === 0) createWindow();
    });
  });

  app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') app.quit();
  });
}
