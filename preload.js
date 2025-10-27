// preload.js - Safely exposes limited renderer helpers while keeping context isolated.
const { contextBridge } = require('electron');

contextBridge.exposeInMainWorld('splashAPI', {
  // Placeholder hook for future enhancements without enabling Node integration.
  ping: () => 'pong'
});
