// Load and manage muted channel patterns
async function getMutedPatterns() {
  const { mutedPatterns = [] } = await chrome.storage.sync.get('mutedPatterns');
  return mutedPatterns;
}

// Check if a URL matches any of the muted patterns
function matchesPattern(url, patterns) {
  return patterns.some(pattern => {
    try {
      // Convert pattern to regex if it isn't already
      const regex = new RegExp(pattern);
      return regex.test(url);
    } catch {
      // If regex is invalid, try literal string match
      return url.includes(pattern);
    }
  });
}

// Listen for messages from content script
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'checkIfMuted') {
    getMutedPatterns()
      .then(patterns => {
        const isMuted = matchesPattern(request.url, patterns);
        sendResponse({ shouldMute: isMuted });
      })
      .catch(error => {
        // Default to not muting if there's an error
        sendResponse({ shouldMute: false });
      });
    return true; // Will respond asynchronously
  }

  if (request.action === 'getMutedPatterns') {
    getMutedPatterns()
      .then(patterns => {
        sendResponse({ patterns });
      })
      .catch(error => {
        sendResponse({ patterns: [] });
      });
    return true;
  }
});

// Initialize storage with default patterns if needed
async function initializeStorage() {
  try {
    const { mutedPatterns } = await chrome.storage.sync.get('mutedPatterns');
    if (!mutedPatterns) {
      await chrome.storage.sync.set({
        mutedPatterns: []
      });
    }
  } catch (error) {
    console.error('Failed to initialize storage:', error);
  }
}

// Initialize on install
chrome.runtime.onInstalled.addListener(initializeStorage);

// Also initialize when service worker starts
initializeStorage();
