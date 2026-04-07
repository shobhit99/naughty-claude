const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('bridge', {
  spankImpact: (phrase) => ipcRenderer.send('spank-impact', phrase),
  hideOverlay: () => ipcRenderer.send('hide-overlay'),
  onSpawnScene: (fn) => ipcRenderer.on('spawn-scene', () => fn()),
  onDropScene: (fn) => ipcRenderer.on('drop-scene', () => fn()),
});
