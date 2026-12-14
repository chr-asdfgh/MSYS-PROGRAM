'use strict';
// MSYS Trainer som Windows-program: ét vindue, der viser app/index.html. Intet internet.
const { app, BrowserWindow, Menu, session } = require('electron');
const path = require('path');
const { pathToFileURL } = require('url');

const START = path.join(__dirname, 'app', 'index.html');
const APP_URL = pathToFileURL(path.join(__dirname, 'app')).href + '/';
let win = null;

function zoom(step) {
  const w = win.webContents;
  w.setZoomLevel(step === 0 ? 0 : Math.max(-3, Math.min(4, w.getZoomLevel() + step)));
}

function menu() {
  const nav = () => win.webContents.navigationHistory;
  return Menu.buildFromTemplate([
    { label: '← Tilbage', click: () => nav().canGoBack() && nav().goBack() },
    { label: 'Frem →', click: () => nav().canGoForward() && nav().goForward() },
    {
      label: 'Vis',
      submenu: [
        { label: 'Større tekst', accelerator: 'CmdOrCtrl+Plus', click: () => zoom(0.5) },
        { label: 'Mindre tekst', accelerator: 'CmdOrCtrl+-', click: () => zoom(-0.5) },
        { label: 'Normal tekst', accelerator: 'CmdOrCtrl+0', click: () => zoom(0) },
        { type: 'separator' },
        { label: 'Fuld skærm til/fra', accelerator: 'F11', role: 'togglefullscreen' },
      ],
    },
    {
      label: 'Rediger',
      submenu: [
        { label: 'Fortryd', role: 'undo' },
        { label: 'Klip', role: 'cut' },
        { label: 'Kopiér', role: 'copy' },
        { label: 'Sæt ind', role: 'paste' },
        { label: 'Markér alt', role: 'selectAll' },
      ],
    },
  ]);
}

function open() {
  win = new BrowserWindow({
    width: 1400,
    height: 900,
    minWidth: 500,
    minHeight: 400,
    show: false,
    title: 'MSYS Trainer',
    icon: path.join(__dirname, 'ikon', 'msys.ico'),
    webPreferences: { nodeIntegration: false, contextIsolation: true, sandbox: true, spellcheck: false },
  });
  win.once('ready-to-show', () => {
    win.maximize();
    win.show();
  });
  // Only the app's own pages may open in the window
  win.webContents.setWindowOpenHandler(() => ({ action: 'deny' }));
  win.webContents.on('will-navigate', (e, url) => {
    if (!url.startsWith(APP_URL)) e.preventDefault();
  });
  win.on('closed', () => (win = null));
  win.loadFile(START);
}

if (!app.requestSingleInstanceLock()) app.quit();
else {
  app.on('second-instance', () => {
    if (!win) return;
    if (win.isMinimized()) win.restore();
    win.focus();
  });
  app.whenReady().then(() => {
    // No internet at all, also if the page should ever ask for something
    session.defaultSession.webRequest.onBeforeRequest({ urls: ['http://*/*', 'https://*/*', 'ws://*/*', 'wss://*/*'] }, (d, cb) => cb({ cancel: true }));
    session.defaultSession.setPermissionRequestHandler((wc, permission, cb) => cb(false));
    Menu.setApplicationMenu(menu());
    open();
  });
  app.on('window-all-closed', () => app.quit());
}
