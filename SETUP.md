# Quick Setup Guide

## Step 1: Load the Extension

1. Open Chrome and go to `chrome://extensions/`
2. Enable **Developer mode** using the toggle in the top-right corner
3. Click **Load unpacked**
4. Navigate to your `chat-notification-filter` folder and select it
5. The extension should now appear in your extensions list

## Step 2: Configure Patterns

1. Click the extension icon in your Chrome toolbar (or find it in your extensions menu)
2. You should see a popup showing "@all Notification Blocker"
3. Click **Open Settings**

## Step 3: Add Channels to Block

In the settings page:

1. **Enter a pattern** that matches the channel URL you want to mute
   - Example: If the channel URL is `https://chat.google.com/u/0/space/some-engineering-space`, 
     you could use the pattern `engineering` or `/space/some-`

2. Click **Add Pattern**

3. The pattern will appear in the list below

4. To remove a pattern, click the **Remove** button next to it

## How to Find Your Channel URL

1. Open a channel in Google Chat
2. Look at the URL bar - it will be something like:
   - `https://chat.google.com/u/0/space/AAAA5AKA...` (spaces)
   - `https://chat.google.com/u/0/dm/user@...` (DMs)

3. You can use any part of this URL as your pattern:
   - `/space/AAAA` - to match spaces starting with AAAA
   - `engineering` - if the space name contains "engineering"
   - `^https://chat.google.com/u/0/space` - advanced regex matching

## Testing

1. Have someone @all mention you in a muted channel
2. Check that:
   - The browser notification does NOT appear
   - The unread badge does NOT appear on the channel in the sidebar

3. Try the same in an unmuted channel to verify it still works

## Troubleshooting

**Issue: Extension doesn't appear in toolbar**
- Check `chrome://extensions/` to see if it loaded successfully
- Look for error messages in the extension's page

**Issue: Notifications still appearing**
- Verify your pattern matches the channel URL correctly
- Try a simpler pattern (e.g., just `engineering` instead of complex regex)
- Check that the mention is actually using @all, not just your name

**Issue: Patterns aren't saving**
- Make sure you're using a Google account for Chrome sync
- Check that the extension has storage permission in Settings

## Uninstalling

1. Go to `chrome://extensions/`
2. Find "@all Notification Blocker"
3. Click the **Remove** button
4. Confirm the removal

Your patterns will be deleted when the extension is uninstalled.
