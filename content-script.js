// Helper function to check for global mention in any language
function isGlobalMention(text) {
  if (!text) return false;
  // Check for various language equivalents of "@all"
  const globalMentionPatterns = [
    '@all',      // English
    '@todos',    // Portuguese
    '@tout',     // French
    '@all',      // German
    '@todos',    // Spanish
    '@todos',    // Italian
  ];
  return globalMentionPatterns.some(pattern => text.includes(pattern));
}

// Cache for mute status to avoid excessive messaging
const muteStatusCache = new Map();
const CACHE_DURATION = 5000; // 5 seconds

function getMuteStatus(url, callback) {
  // Check cache first
  const cached = muteStatusCache.get(url);
  if (cached && Date.now() - cached.time < CACHE_DURATION) {
    callback(cached.shouldMute);
    return;
  }

  // Query service worker
  try {
    chrome.runtime.sendMessage(
      { action: 'checkIfMuted', url: url },
      (response) => {
        if (chrome.runtime.lastError) {
          callback(false);
          return;
        }
        const shouldMute = response && response.shouldMute;
        muteStatusCache.set(url, { shouldMute, time: Date.now() });
        callback(shouldMute);
      }
    );
  } catch (error) {
    callback(false);
  }
}

// Override the Notification constructor
const OriginalNotification = window.Notification;
const NotificationHandler = function(title, options = {}) {
  const isGlobalMentionNotification = isGlobalMention(title) || (options.body && isGlobalMention(options.body));

  if (isGlobalMentionNotification) {
    // Check if we should mute this notification
    getMuteStatus(window.location.href, (shouldMute) => {
      if (!shouldMute) {
        // Not muted, create the notification
        new OriginalNotification(title, options);
      }
      // If muted, do nothing (notification is blocked)
    });
    // Return early without creating a notification
    return;
  }

  // For non-global-mention notifications, create normally
  return new OriginalNotification(title, options);
};

// Copy properties from original Notification
NotificationHandler.permission = OriginalNotification.permission;
NotificationHandler.requestPermission = OriginalNotification.requestPermission.bind(OriginalNotification);

// Replace window.Notification with our handler
window.Notification = NotificationHandler;
