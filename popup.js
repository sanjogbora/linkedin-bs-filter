// Popup script for settings

document.addEventListener('DOMContentLoaded', async () => {
  const apiKeyInput = document.getElementById('apiKey');
  const saveButton = document.getElementById('save');
  const statusDiv = document.getElementById('status');
  
  // Load saved settings
  const { apiKey } = await chrome.storage.sync.get(['apiKey']);
  
  if (apiKey) {
    apiKeyInput.value = apiKey;
  }
  
  // Save settings
  saveButton.addEventListener('click', async () => {
    const apiKey = apiKeyInput.value.trim();
    
    if (!apiKey) {
      showStatus('Please enter an API key', 'error');
      return;
    }
    
    try {
      await chrome.storage.sync.set({ apiKey });
      showStatus('Settings saved successfully!', 'success');
      
      // Reload LinkedIn tabs to apply changes
      const tabs = await chrome.tabs.query({ url: 'https://www.linkedin.com/*' });
      tabs.forEach(tab => chrome.tabs.reload(tab.id));
      
    } catch (error) {
      showStatus('Failed to save settings', 'error');
    }
  });
  
  function showStatus(message, type) {
    statusDiv.textContent = message;
    statusDiv.className = `status ${type}`;
    
    setTimeout(() => {
      statusDiv.className = 'status';
    }, 3000);
  }
});
