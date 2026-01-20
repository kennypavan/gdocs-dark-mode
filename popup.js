const toggle = document.getElementById('darkModeToggle');

// Load saved state
chrome.storage.sync.get(['darkMode'], (result) => {
  toggle.checked = result.darkMode || false;
});

// Handle toggle change
toggle.addEventListener('change', async () => {
  const darkMode = toggle.checked;
  
  // Save state
  chrome.storage.sync.set({ darkMode });
  
  // Apply to current tab
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  chrome.tabs.sendMessage(tab.id, { darkMode });
});