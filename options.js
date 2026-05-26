// Load patterns from storage
async function loadPatterns() {
  const { mutedPatterns = [] } = await chrome.storage.sync.get('mutedPatterns');
  const patternList = document.getElementById('patternList');
  patternList.innerHTML = '';

  mutedPatterns.forEach((pattern, index) => {
    addPatternToUI(pattern, index);
  });

  if (mutedPatterns.length === 0) {
    patternList.innerHTML = '<p class="empty">No patterns added yet</p>';
  }
}

// Add pattern element to UI
function addPatternToUI(pattern, index) {
  const patternList = document.getElementById('patternList');

  // Remove empty message if present
  const emptyMsg = patternList.querySelector('.empty');
  if (emptyMsg) {
    emptyMsg.remove();
  }

  const patternEl = document.createElement('div');
  patternEl.className = 'pattern-item';
  patternEl.innerHTML = `
    <span class="pattern-text">${escapeHtml(pattern)}</span>
    <button class="btn btn-danger" data-index="${index}">Remove</button>
  `;

  patternEl.querySelector('.btn-danger').addEventListener('click', () => {
    removePattern(index);
  });

  patternList.appendChild(patternEl);
}

// Add new pattern
async function addPattern() {
  const input = document.getElementById('newPattern');
  const pattern = input.value.trim();

  if (!pattern) {
    showStatus('Please enter a pattern', 'error');
    return;
  }

  // Validate regex if it looks like regex
  if (pattern.startsWith('/') || pattern.includes('.*') || pattern.includes('|')) {
    try {
      new RegExp(pattern);
    } catch (e) {
      showStatus(`Invalid regex: ${e.message}`, 'error');
      return;
    }
  }

  const { mutedPatterns = [] } = await chrome.storage.sync.get('mutedPatterns');

  if (mutedPatterns.includes(pattern)) {
    showStatus('Pattern already exists', 'error');
    return;
  }

  mutedPatterns.push(pattern);
  await chrome.storage.sync.set({ mutedPatterns });

  input.value = '';
  showStatus('Pattern added successfully', 'success');
  loadPatterns();
}

// Remove pattern
async function removePattern(index) {
  const { mutedPatterns = [] } = await chrome.storage.sync.get('mutedPatterns');
  mutedPatterns.splice(index, 1);
  await chrome.storage.sync.set({ mutedPatterns });

  showStatus('Pattern removed', 'success');
  loadPatterns();
}

// Show status message
function showStatus(message, type) {
  const status = document.getElementById('status');
  status.textContent = message;
  status.className = `status ${type}`;
  setTimeout(() => {
    status.textContent = '';
    status.className = 'status';
  }, 3000);
}

// Escape HTML to prevent XSS
function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

// Event listeners
document.getElementById('addBtn').addEventListener('click', addPattern);
document.getElementById('newPattern').addEventListener('keypress', (e) => {
  if (e.key === 'Enter') {
    addPattern();
  }
});

// Load patterns on page load
loadPatterns();
