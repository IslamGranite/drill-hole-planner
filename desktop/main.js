// Drill Hole Planner 2.6: desktop shell (offline)
const { app, BrowserWindow, Menu, dialog, shell } = require('electron');
const path = require('path'), fs = require('fs');
let win;
const js = s => win && win.webContents.executeJavaScript(s).catch(() => {});
async function saveAsPdf() {
  const r = await dialog.showSaveDialog(win, { title: 'Save as PDF', defaultPath: 'Drilling plan.pdf', filters: [{ name: 'PDF', extensions: ['pdf'] }] });
  if (r.canceled || !r.filePath) return;
  const data = await win.webContents.printToPDF({ printBackground: true, pageSize: 'A4', landscape: false, margins: { marginType: 'default' } });
  fs.writeFileSync(r.filePath, data); shell.showItemInFolder(r.filePath);
}
function buildMenu() {
  // The application window has its own menu bar (File, Import, Export, Data, Planning, Analysis, View, Help).
  // This native menu is hidden (Alt shows it) and keeps the system shortcuts, PDF export and zoom.
  const isMac = process.platform === 'darwin', act = a => () => js(`window.__dhp.act(${JSON.stringify(a)})`);
  Menu.setApplicationMenu(Menu.buildFromTemplate([
    ...(isMac ? [{ role: 'appMenu' }] : []),
    { label: 'File', submenu: [
      { label: 'New project…', accelerator: 'CmdOrCtrl+Alt+N', click: act('new') },
      { label: 'Open project…', accelerator: 'CmdOrCtrl+O', click: act('bo') },
      { label: 'Recent projects…', click: act('recent') },
      { label: 'Save project', accelerator: 'CmdOrCtrl+S', click: act('bs') },
      { label: 'Save project as…', accelerator: 'CmdOrCtrl+Shift+S', click: act('saveas') },
      { type: 'separator' },
      { label: 'Import table (Excel / CSV)…', accelerator: 'CmdOrCtrl+I', click: act('imp') },
      { label: 'Export to Excel…', accelerator: 'CmdOrCtrl+E', click: act('bx') },
      { label: 'Export for mining software (ZIP)…', click: act('bmine') },
      { label: 'Export map image (PNG)…', accelerator: 'CmdOrCtrl+M', click: act('map-png') },
      { type: 'separator' },
      { label: 'Save as PDF…', accelerator: 'CmdOrCtrl+Shift+P', click: saveAsPdf },
      { label: 'Print…', accelerator: 'CmdOrCtrl+P', click: () => win.webContents.print({ printBackground: true }) },
      { type: 'separator' }, isMac ? { role: 'close' } : { role: 'quit', label: 'Exit' }] },
    { label: 'Edit', submenu: [{ label: 'Undo change', accelerator: 'CmdOrCtrl+Z', click: () => js("document.activeElement&&/^(INPUT|TEXTAREA)$/.test(document.activeElement.tagName)?document.execCommand('undo'):window.__dhp.act('bu')") }, { type: 'separator' }, { role: 'cut' }, { role: 'copy' }, { role: 'paste' }, { role: 'selectAll' }] },
    { label: 'View', submenu: [{ label: 'العربية', click: () => js("window.__dhp.setLang('ar')") }, { label: 'English', click: () => js("window.__dhp.setLang('en')") }, { type: 'separator' }, { role: 'reload' }, { type: 'separator' }, { role: 'zoomIn' }, { role: 'zoomOut' }, { role: 'resetZoom' }, { type: 'separator' }, { role: 'togglefullscreen' }] },
    { label: 'Help', submenu: [{ label: 'About Drill Hole Planner', click: act('about') }] }
  ]));
}
function createWindow() {
  win = new BrowserWindow({ width: 1500, height: 960, minWidth: 420, minHeight: 500, title: 'Drill Hole Planner', icon: path.join(__dirname, 'icon.png'), backgroundColor: '#ffffff', autoHideMenuBar: true,
    webPreferences: { contextIsolation: true, nodeIntegration: false, sandbox: true, spellcheck: false } });
  win.loadFile(path.join(__dirname, 'index.html'));
  win.webContents.on('will-navigate', (e, url) => { if (!url.startsWith('file://')) { e.preventDefault(); shell.openExternal(url); } });
  win.webContents.setWindowOpenHandler(({ url }) => { if (/^https?:/.test(url)) shell.openExternal(url); return { action: 'deny' }; });
  // downloads (Excel, project files): always ask where to save
  win.webContents.session.on('will-download', (e, item) => {
    const p = dialog.showSaveDialogSync(win, { defaultPath: path.join(app.getPath('documents'), item.getFilename()) });
    if (p) { item.setSavePath(p); item.once('done', (ev, state) => { if (state === 'completed') shell.showItemInFolder(p); }); } else item.cancel();
  });
}
app.whenReady().then(() => { buildMenu(); createWindow(); app.on('activate', () => { if (BrowserWindow.getAllWindows().length === 0) createWindow(); }); });
app.on('window-all-closed', () => { if (process.platform !== 'darwin') app.quit(); });
