const { app, BrowserWindow, ipcMain, dialog, Menu } = require('electron');
const path = require('path');
const fs = require('fs');

function createWindow() {
  const win = new BrowserWindow({
    width: 1200,
    height: 820,
    backgroundColor: '#141312',
    title: 'Polaroid',
    webPreferences: { preload: path.join(__dirname, 'preload.js'), contextIsolation: true }
  });
  Menu.setApplicationMenu(null);
  win.loadFile(path.join(__dirname, '..', 'www', 'index.html'));
}

ipcMain.handle('save', async (event, name, data) => {
  const win = BrowserWindow.fromWebContents(event.sender);
  const ext = path.extname(name).slice(1);
  const isVideo = ['mp4', 'webm'].includes(ext);
  const { canceled, filePath } = await dialog.showSaveDialog(win, {
    defaultPath: path.join(app.getPath(isVideo ? 'videos' : 'pictures'), name),
    filters: [{ name: isVideo ? 'Vídeo' : 'Imagem', extensions: [ext] }]
  });
  if (canceled || !filePath) return null;
  await fs.promises.writeFile(filePath, Buffer.from(data));
  return filePath;
});

app.whenReady().then(createWindow);
app.on('window-all-closed', () => app.quit());
