const { contextBridge, ipcRenderer } = require('electron');

// Die einzige Verbindung zwischen der Seite und dem Dateisystem:
// lesen und schreiben der einen Datendatei, Speicherort wählen.
contextBridge.exposeInMainWorld('raumDesktop', {
  read: () => ipcRenderer.invoke('data:read'),
  write: (data) => ipcRenderer.invoke('data:write', data),
  chooseExisting: () => ipcRenderer.invoke('data:chooseExisting'),
  chooseNew: (current) => ipcRenderer.invoke('data:chooseNew', current)
});
