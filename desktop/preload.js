const { contextBridge, ipcRenderer } = require('electron');

// Die einzige Verbindung zwischen der Seite und dem Dateisystem:
// Datendatei lesen und schreiben, Speicherort wählen, PDFs in Vertragsordnern ablegen.
contextBridge.exposeInMainWorld('raumDesktop', {
  read: () => ipcRenderer.invoke('data:read'),
  write: (data) => ipcRenderer.invoke('data:write', data),
  chooseExisting: () => ipcRenderer.invoke('data:chooseExisting'),
  chooseNew: (current) => ipcRenderer.invoke('data:chooseNew', current),
  // Vertragsordner: Ordner anlegen, PDF hineinschreiben, im Explorer zeigen
  docFolder: (info) => ipcRenderer.invoke('doc:folder', info),
  saveDoc: (info) => ipcRenderer.invoke('doc:save', info),
  showFile: (p) => ipcRenderer.invoke('doc:show', p),
  openDocs: () => ipcRenderer.invoke('doc:openRoot')
});
