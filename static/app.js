const messageBox = document.getElementById('message');
const count = document.getElementById('charCount');
const scanBtn = document.getElementById('scanBtn');
const errorBox = document.getElementById('errorBox');
const historyList = document.getElementById('historyList');
let historyItems = [];

messageBox.addEventListener('input', () => count.textContent = `${messageBox.value.length.toLocaleString()} / 2,000 characters`);
document.getElementById('clearBtn').addEventListener('click', () => {
  messageBox.value = ''; count.textContent = '0 / 2,000 characters'; errorBox.textContent = '';
});
document.querySelectorAll('.sample').forEach(btn => btn.addEventListener('click', () => {
  messageBox.value = btn.dataset.message;
  count.textContent = `${messageBox.value.length} / 2,000 characters`;
}));
document.getElementById('clearHistory').addEventListener('click', () => {
  historyItems = []; renderHistory();
});

scanBtn.addEventListener('click', async () => {
  const message = messageBox.value.trim();
  errorBox.textContent = '';
  if (!message) { errorBox.textContent = 'Please enter a message before scanning.'; messageBox.focus(); return; }
  scanBtn.disabled = true;
  scanBtn.querySelector('span:first-child').textContent = 'Analysing...';
  try {
    const response = await fetch('/predict', {
      method: 'POST', headers: {'Content-Type': 'application/json'},
      body: JSON.stringify({message})
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || 'Could not analyse this message.');
    showResult(result);
    historyItems.unshift({label: result.label, message: result.message, time: new Date().toLocaleTimeString([], {hour:'2-digit', minute:'2-digit'})});
    historyItems = historyItems.slice(0, 8);
    renderHistory();
  } catch (err) {
    errorBox.textContent = err.message || 'Something went wrong. Please try again.';
  } finally {
    scanBtn.disabled = false;
    scanBtn.querySelector('span:first-child').textContent = 'Scan message';
  }
});

function showResult(r) {
  document.getElementById('emptyResult').classList.add('hidden');
  const content = document.getElementById('resultContent');
  content.classList.remove('hidden');
  const badge = document.getElementById('resultBadge');
  badge.classList.toggle('spam', r.is_spam);
  document.getElementById('resultSymbol').textContent = r.is_spam ? '!' : '✓';
  document.getElementById('resultLabel').textContent = r.label;
  document.getElementById('resultExplain').textContent = r.is_spam
    ? 'This message has patterns commonly associated with unsolicited or promotional messages. Be careful with links, calls and requests for personal information.'
    : 'The model considers this message more likely to be a genuine, non-spam message. Still use caution with unexpected requests.';
  document.getElementById('spamPercent').textContent = `${r.spam_probability}%`;
  document.getElementById('safePercent').textContent = `${r.safe_probability}%`;
  document.getElementById('spamBar').style.width = `${r.spam_probability}%`;
  document.getElementById('safeBar').style.width = `${r.safe_probability}%`;
}
function renderHistory() {
  if (!historyItems.length) {
    historyList.innerHTML = '<div class="history-empty">No messages scanned yet. Your recent checks will appear here.</div>';
    return;
  }
  historyList.innerHTML = historyItems.map(item => `
    <div class="history-row">
      <span class="history-type ${item.label === 'SPAM' ? 'spam' : ''}">${item.label}</span>
      <span class="history-message" title="${escapeHtml(item.message)}">${escapeHtml(item.message)}</span>
      <span class="history-time">${item.time}</span>
    </div>`).join('');
}
function escapeHtml(s) {
  return s.replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
}
