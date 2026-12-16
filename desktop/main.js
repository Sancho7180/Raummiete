const { app, BrowserWindow, ipcMain, dialog, shell } = require('electron');
const fs = require('fs');
const path = require('path');

// Wo die Datendatei liegt, merkt sich die App in ihrem eigenen Einstellungsordner.
const settingsFile = () => path.join(app.getPath('userData'), 'einstellungen.json');
const defaultData = () => path.join(app.getPath('documents'), 'Raummiete', 'raummiete-daten.json');

function readSettings() {
  try { return JSON.parse(fs.readFileSync(settingsFile(), 'utf8')); } catch { return {}; }
}
function writeSettings(s) {
  fs.mkdirSync(path.dirname(settingsFile()), { recursive: true });
  fs.writeFileSync(settingsFile(), JSON.stringify(s, null, 2));
}
const dataPath = () => readSettings().dataPath || defaultData();

function writeAtomic(file, data) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  const tmp = file + '.' + process.pid + '.tmp';
  fs.writeFileSync(tmp, JSON.stringify(data, null, 1));
  fs.renameSync(tmp, file);
}

ipcMain.handle('data:read', () => {
  const file = dataPath();
  try {
    if (!fs.existsSync(file)) return { path: file, data: null };
    return { path: file, data: JSON.parse(fs.readFileSync(file, 'utf8')) };
  } catch (e) {
    return { path: file, error: e.code || e.message };
  }
});

ipcMain.handle('data:write', (_e, data) => {
  const file = dataPath();
  try {
    if (fs.existsSync(file)) fs.copyFileSync(file, file + '.bak');
    writeAtomic(file, data);
    return { ok: true };
  } catch (e) {
    return { error: e.code || e.message };
  }
});

ipcMain.handle('data:chooseExisting', async (e) => {
  const win = BrowserWindow.fromWebContents(e.sender);
  const r = await dialog.showOpenDialog(win, {
    title: 'Vorhandene Datendatei öffnen',
    defaultPath: path.dirname(dataPath()),
    filters: [{ name: 'Raummiete-Daten', extensions: ['json'] }],
    properties: ['openFile']
  });
  if (r.canceled || !r.filePaths[0]) return null;
  writeSettings({ ...readSettings(), dataPath: r.filePaths[0] });
  return r.filePaths[0];
});

ipcMain.handle('data:chooseNew', async (e, current) => {
  const win = BrowserWindow.fromWebContents(e.sender);
  const r = await dialog.showSaveDialog(win, {
    title: 'Neuen Speicherort für die Daten wählen',
    defaultPath: path.join(path.dirname(dataPath()), 'raummiete-daten.json'),
    filters: [{ name: 'Raummiete-Daten', extensions: ['json'] }]
  });
  if (r.canceled || !r.filePath) return null;
  writeAtomic(r.filePath, current);
  writeSettings({ ...readSettings(), dataPath: r.filePath });
  return r.filePath;
});

// ---------- Vertragsordner ----------
// Für jeden Vertrag ein Ordner neben der Datendatei: <Ordner der Daten>/Verträge/2026-0001 Name
const docsRoot = () => path.join(path.dirname(dataPath()), 'Verträge');
const safe = (s, max) => String(s || '').replace(/[\\/:*?"<>|\u0000-\u001f]+/g, ' ').replace(/\s+/g, ' ').trim().replace(/^[. ]+|[. ]+$/g, '').slice(0, max);

function contractDir(info) {
  const key = String(info && info.key || '');
  if (!/^\d{4}-\d{1,8}$/.test(key)) throw new Error('ungültige Vertragsnummer');
  const root = docsRoot();
  fs.mkdirSync(root, { recursive: true });
  // Vorhandenen Ordner dieses Vertrags weiterverwenden, auch wenn der Name geändert wurde
  const found = fs.readdirSync(root, { withFileTypes: true })
    .find(d => d.isDirectory() && (d.name === key || d.name.startsWith(key + ' ')));
  const dir = path.join(root, found ? found.name : (key + ' ' + safe(info.name, 60)).trim());
  fs.mkdirSync(dir, { recursive: true });
  return dir;
}

ipcMain.handle('doc:folder', (_e, info) => {
  try { return { path: contractDir(info) }; } catch (e) { return { error: e.code || e.message }; }
});

ipcMain.handle('doc:save', (_e, info) => {
  try {
    const dir = contractDir(info);
    let file = safe(path.basename(String(info.file || 'Dokument.pdf')), 120);
    if (!file.toLowerCase().endsWith('.pdf')) file += '.pdf';
    const bytes = info.bytes;
    if (!(bytes instanceof Uint8Array) || bytes.length > 50 * 1024 * 1024) throw new Error('ungültige Datei');
    const target = path.join(dir, file);
    const tmp = target + '.' + process.pid + '.tmp';
    fs.writeFileSync(tmp, Buffer.from(bytes));
    fs.renameSync(tmp, target);
    return { path: target };
  } catch (e) {
    return { error: e.code || e.message };
  }
});

ipcMain.handle('doc:show', (_e, p) => {
  const root = path.resolve(docsRoot()) + path.sep;
  const target = path.resolve(String(p || ''));
  if (target.startsWith(root) && fs.existsSync(target)) shell.showItemInFolder(target);
});

ipcMain.handle('doc:openRoot', () => {
  const root = docsRoot();
  fs.mkdirSync(root, { recursive: true });
  return shell.openPath(root);
});

function createWindow() {
  const win = new BrowserWindow({
    width: 1100, height: 900, minWidth: 380,
    title: 'Raummiete',
    icon: path.join(__dirname, 'icon.png'),
    autoHideMenuBar: true,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true
    }
  });
  // Links zu Webseiten im normalen Browser öffnen, nicht in der App.
  win.webContents.setWindowOpenHandler(({ url }) => {
    if (url.startsWith('https://')) shell.openExternal(url);
    return { action: 'deny' };
  });
  win.webContents.on('will-navigate', (ev, url) => {
    if (!url.startsWith('file://')) { ev.preventDefault(); if (url.startsWith('https://')) shell.openExternal(url); }
  });
  win.loadFile(path.join(__dirname, 'app', 'index.html'));
}

app.whenReady().then(createWindow);
app.on('window-all-closed', () => app.quit());
