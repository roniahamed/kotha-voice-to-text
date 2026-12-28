const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('kotha', {
  send: (name, data) => ipcRenderer.send(name, data),
  onState: (show) => ipcRenderer.on('state', (_event, state) => show(state)),
  onTab: (open) => ipcRenderer.on('tab', (_event, tab) => open(tab)),
});
