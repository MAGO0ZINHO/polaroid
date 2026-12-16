const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('native', {
  save: (name, data) => ipcRenderer.invoke('save', name, data)
});
