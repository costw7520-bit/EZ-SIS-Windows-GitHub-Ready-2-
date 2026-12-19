const { contextBridge } = require('electron');

contextBridge.exposeInMainWorld('ezDesktop', {
  isDesktop: true,
  platform: process.platform,
});
