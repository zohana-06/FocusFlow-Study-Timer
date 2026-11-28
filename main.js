// Import the tools we need from Electron
const { app, BrowserWindow } = require('electron');

// This function creates the application window
function createWindow() {
  const mainWindow = new BrowserWindow({
    width: 900,
    height: 650,
    minWidth: 700,
    minHeight: 560,
    title: 'FocusFlow – Study Timer',
    backgroundColor: '#0f172a',
    autoHideMenuBar: true,
    webPreferences: {
      contextIsolation: true,   // keeps the page separate from Electron internals
      nodeIntegration: false    // the page cannot use Node.js directly
    }
  });

  // Load our page into the window
  mainWindow.loadFile('index.html');
}

// When Electron is ready, create the window
app.whenReady().then(() => {
  createWindow();

  // macOS only: re-create the window if the app icon is clicked and none are open
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

// Quit the app when all windows are closed (except on macOS)
app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});
