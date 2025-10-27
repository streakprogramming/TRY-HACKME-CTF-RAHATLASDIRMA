// renderer.js - Handles simple splash interactions without Node access.
window.addEventListener('DOMContentLoaded', () => {
  // Trigger the CSS animation once the DOM is ready.
  document.body.classList.add('ready');

  // Example usage of the safe preload API for debugging.
  if (window.splashAPI) {
    console.debug('Splash preload ping:', window.splashAPI.ping());
  }
});
