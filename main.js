// main.js - Electron main process controlling the application lifecycle and window creation.
const { app, BrowserWindow } = require('electron');
const path = require('path');

function createWindow() {
  // Configure the splash window to be centered, fixed size, and not resizable for a kiosk feel.
  const splash = new BrowserWindow({
    width: 720,
    height: 420,
    resizable: false,
    fullscreenable: false,
    maximizable: false,
    show: false,
    center: true,
    backgroundColor: '#f3f4f6',
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true
    }
  });

  splash.loadFile(path.join(__dirname, 'src', 'index.html'));

  // Show the window only when ready to avoid visual glitches.
  splash.once('ready-to-show', () => {
    splash.show();
  });
}

app.whenReady().then(() => {
  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});
