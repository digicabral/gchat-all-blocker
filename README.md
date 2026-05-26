# @all Notification Blocker

A Chrome extension that prevents global mention notifications in specific Google Chat channels (supports @all, @todos, @tout, and more).

## Features

- **Suppress global mention notifications** - Block browser notifications when you're mentioned with @all, @todos, @tout, etc.
- **Multi-language support** - Works with English (@all), Portuguese (@todos), French (@tout), and more
- **Hide Chat UI indicators** - Remove unread badges and highlights for global mentions in muted channels
- **URL pattern matching** - Use regex or simple text patterns to specify which channels to mute
- **Easy management** - Add and remove patterns from the options page

## Installation

1. Clone or download this extension
2. Open `chrome://extensions/`
3. Enable **Developer mode** (toggle in top right)
4. Click **Load unpacked**
5. Select the `chat-notification-filter` folder
6. The extension icon will appear in your Chrome toolbar

## Usage

### Configure Muted Channels

1. Click the extension icon in your toolbar
2. Click **Open Settings**
3. Enter URL patterns for channels where you want to block @all notifications
4. Click **Add Pattern**

### Pattern Examples

- `engineering` - Simple text matching for URLs containing "engineering"
- `random|off-topic` - Multiple channels using pipe (OR) operator
- `chat.google.com/u/0/space/AAAA.*` - Regex pattern for specific space IDs
- `/archive` - Matches channels with "/archive" in the URL

## How It Works

1. **Content Script** - Intercepts notification requests on Google Chat pages
2. **Multi-language Detection** - Detects global mentions in multiple languages:
   - English: @all
   - Portuguese: @todos
   - French: @tout
   - Spanish: @todos
   - And more
3. **Pattern Matching** - Checks if the current channel URL matches any muted patterns
4. **Notification Blocking** - Suppresses both browser notifications and Chat UI indicators
5. **Persistent Storage** - Your patterns are saved to Chrome's sync storage

## Technical Details

- **Manifest V3** - Uses the latest Chrome extension API
- **Service Worker** - Background service worker manages settings
- **Content Script** - Runs on Google Chat pages to intercept notifications
- **Regex Support** - Full regex pattern support with fallback to simple text matching

## Troubleshooting

### Notifications still appearing?
- Check that the pattern matches your channel URL
- Visit `chrome://extensions/` and verify the extension is enabled
- The notification might not be an @all mention - check the notification text

### Pattern not working?
- Make sure your regex is valid (test in browser console)
- Use simpler patterns like `engineering` instead of complex regex if unsure
- Remember patterns are case-sensitive

## Development

Files structure:
- `manifest.json` - Extension configuration
- `service-worker.js` - Background service worker
- `content-script.js` - Runs on Google Chat pages
- `options.html/js` - Settings page
- `popup.html` - Extension popup
- `styles.css` - Styling

## Permissions Explained

- **notifications** - Required to intercept and block notifications
- **storage** - To save your muted patterns
- **scripting** - To inject content scripts on Google Chat pages
- **host_permissions** - Access to mail.google.com and chat.google.com

## License

MIT
