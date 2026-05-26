document.addEventListener('DOMContentLoaded', () => {
  // Load pattern count
  chrome.storage.sync.get('mutedPatterns', (data) => {
    const count = data.mutedPatterns ? data.mutedPatterns.length : 0;
    document.getElementById('patternCount').textContent = count > 0 ? `${count} pattern${count !== 1 ? 's' : ''}` : 'No patterns';
  });

  // Open settings page
  const settingsBtn = document.getElementById('settingsBtn');
  if (settingsBtn) {
    settingsBtn.addEventListener('click', () => {
      console.log('Settings button clicked');
      chrome.runtime.openOptionsPage();
    });
  } else {
    console.error('Settings button not found');
  }
});
