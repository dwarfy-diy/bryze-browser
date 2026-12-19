const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('bryzeWin', {
  send: (action) => ipcRenderer.send('bryze:win', action)
});