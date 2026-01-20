// Apply dark mode
function applyDarkMode(enabled) {
  let style = document.getElementById('dark-mode-style');
  
  if (enabled) {
    if (!style) {
      style = document.createElement('style');
      style.id = 'dark-mode-style';
      style.textContent = `
        html {
          filter: invert(1) hue-rotate(180deg);
        }
        img, video, [style*="background-image"] {
          filter: invert(1) hue-rotate(180deg);
        }
      `;
      document.head.appendChild(style);
    }
  } else {
    if (style) {
      style.remove();
    }
  }
}

// Load saved preference on page load
chrome.storage.sync.get(['darkMode'], (result) => {
  applyDarkMode(result.darkMode || false);
});

// Listen for toggle changes
chrome.runtime.onMessage.addListener((request) => {
  applyDarkMode(request.darkMode);
});