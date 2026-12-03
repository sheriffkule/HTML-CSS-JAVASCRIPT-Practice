const state = {
  expression: '',
  memory: 0,
  history: [],
  drawerOpen: false,
};

const displayExpr = document.getElementById('displayExpr');
const displayRes = document.getElementById('displayRes');
const btnGrid = document.getElementById('btnGrid');
const convArea = document.getElementById('convArea');
const tabCalc = document.getElementById('tabCalc');
const tabConv = document.getElementById('tabConv');
const openHistory = document.getElementById('openHistory');
const drawerOverlay = document.getElementById('drawerOverlay');
const drawer = document.getElementById('drawer');
const closeHistory = document.getElementById('closeHistory');
const historyList = document.getElementById('historyList');
const clearHistory = document.getElementById('clearHistory');
const binInput = document.getElementById('binInput');
const decInput = document.getElementById('decInput');
const binOut = document.getElementById('binOut');
const decOut = document.getElementById('decOut');
const memCanvas = document.getElementById('memCanvas');
const memCtx = memCanvas.getContext('2d');

// Helpers
function renderDisplay() {
  displayExpr.textContent = state.expression || '0';
}

function setResultText(s) {
  displayRes.textContent = s || '';
}

function pushHistory(entry) {
  state.history.unshift(entry);
  if (state.history.length > 20) state.history.pop();
  renderHistory();
}

function renderHistory() {
  historyList.innerHTML = '';
  state.history.forEach((h, idx) => {
    const li = document.createElement('li');
    li.className = 'history-item';
    li.dataset.idx = idx;
    li.innerHTML =
      h.type === 'calc'
        ? `<strong>Calc</strong> - ${escapeHtml(h.text)} <br /><small>${h.bin} = ${h.dec} (dec)</small>`
        : `<strong>Conv</strong> - ${escapeHtml(h.text)} <br /><small>${h.bin} = ${h.dec} (dec)</small>`;
    historyList.appendChild(li);
  });
}

function escapeHtml(str) {
  return String(str).replace(
    /[&<>"']/g,
    (s) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[s],
  );
}

// Calculation
function tryCalculate() {
  const match = state.expression.match(/^([01]+)([+\-*/])([01]+)$/);
  if (!match) return;

  const a = parseInt(match[1], 2);
  const op = match[2];
  const b = parseInt(match[3], 2);
  if (
    !Number.isSafeInteger(a) ||
    !Number.isSafeInteger(b) ||
    a > 0x7fffffff ||
    b > 0x7fffffff
  ) {
    setResultText('Error');
    return;
  }

  let res;
  switch (op) {
    case '+':
      res = a + b;
      break;
    case '-':
      res = a - b;
      break;
    case '*':
      res = a * b;
      break;
    case '/':
      res = b === 0 ? NaN : Math.floor(a / b);
      break;
    default:
      setResultText('Error');
      return;
  }

  if (!Number.isFinite(res) || res < 0) {
    setResultText('Error');
    return;
  }

  const bin = res.toString(2);
  const dec = res;
  setResultText(`${bin} (bin) = ${dec} (dec)`);
  pushHistory({ type: 'calc', text: state.expression + ' = ' + bin, bin, dec });
}

// Converter
binInput.addEventListener('input', () => {
  const v = binInput.value.trim();
  if (/^[01]+$/.test(v)) {
    const dec = parseInt(v, 2);
    if (Number.isSafeInteger(dec) && dec <= 0x7fffffff) {
      binOut.textContent = String(dec);
      pushHistoryIfNew('conv', v);
    } else {
      binOut.textContent = 'Out of range';
    }
  } else {
    binOut.textContent = v ? 'Invalid binary' : '';
  }
});

decInput.addEventListener('input', () => {
  const v = decInput.value.trim();
  const dec = Number(v);
  if (v !== '' && /^[0-9]+$/.test(v) && Number.isSafeInteger(dec) && dec >= 0 && dec <= 0x7fffffff) {
    decOut.textContent = dec.toString(2);
    pushHistoryIfNew('conv', dec.toString(2));
  } else {
    decOut.textContent = '';
  }
});

function pushHistoryIfNew(type, bin) {
  const dec = parseInt(bin, 2);
  const text = type === 'conv' ? bin + ' ⇆ ' + dec : bin;
  // Avoid duplicating back-to-back identical convs
  if (state.history[0] && state.history[0].type === 'conv' && state.history[0].bin === bin) return;
  pushHistory({ type: 'conv', text, bin, dec });
}

// Buttons: event delegation
btnGrid.addEventListener('click', (ev) => {
  const btn = ev.target.closest('button');
  if (!btn) return;
  const val = btn.textContent.trim();

  if (val === 'C') {
    state.expression = '';
    setResultText('');
  } else if (val === '←') {
    state.expression = state.expression.slice(0, -1);
  } else if (val === '=') {
    tryCalculate();
  } else if (val === 'M+') {
    // add last result (decimal) to memory if available
    const last = displayRes.textContent.match(/=\s*(\d+)\s+\(dec\)/);
    const dec = last ? Number(last[1]) : NaN;
    if (Number.isFinite(dec)) {
      state.memory += dec;
      drawMemoryGraph();
      pushHistory({
        type: 'calc',
        text: 'M+ → ' + state.memory.toString(2),
        bin: state.memory.toString(2),
        dec: state.memory,
      });
    }
  } else if (val === 'M-') {
    const last = displayRes.textContent.match(/=\s*(\d+)\s+\(dec\)/);
    const dec = last ? Number(last[1]) : NaN;
    if (Number.isFinite(dec)) {
      state.memory -= dec;
      if (state.memory < 0) state.memory = 0;
      drawMemoryGraph();
      pushHistory({
        type: 'calc',
        text: 'M- → ' + state.memory.toString(2),
        bin: state.memory.toString(2),
        dec: state.memory,
      });
    }
  } else if (val === 'MR') {
    state.expression += (state.memory >>> 0).toString(2);
  } else if (val == 'MC') {
    state.memory = 0;
    drawMemoryGraph();
    pushHistory({
      type: 'calc',
      text: 'MC',
      bin: '0',
      dec: 0,
    });
  } else {
    // accept only 0 and 1 operators
    if (/^[01+\-*/]$/.test(val)) {
      state.expression += val;
    }
  }
  renderDisplay();
});

// Keyboard shortcuts
document.addEventListener('keydown', (ev) => {
  if (document.activeElement && (document.activeElement === binInput || document.activeElement === decInput))
    return;
  const key = ev.key;

  if (/^[01+\-*/]$/.test(key)) {
    state.expression += key;
    renderDisplay();
    ev.preventDefault();
  } else if (key === 'Backspace') {
    state.expression = state.expression.slice(0, -1);
    renderDisplay();
    ev.preventDefault();
  } else if (key === 'Enter') {
    tryCalculate();
    ev.preventDefault();
  } else if (key.toLocaleLowerCase() === 'c') {
    state.expression = '';
    setResultText('');
    renderDisplay();
    ev.preventDefault();
  }
});

// History drawer open/close
function openDrawer() {
  drawerOverlay.classList.add('open');
  drawer.classList.add('open');
  drawerOverlay.setAttribute('aria-hidden', 'false');
  state.drawerOpen = true;
}

function closeDrawer() {
  drawerOverlay.classList.remove('open');
  drawer.classList.remove('open');
  drawerOverlay.setAttribute('aria-hidden', 'true');
  state.drawerOpen = false;
}

openHistory.addEventListener('click', openDrawer);
closeHistory.addEventListener('click', closeDrawer);

drawerOverlay.addEventListener('click', (ev) => {
  if (ev.target === drawerOverlay) closeDrawer();
});

// History click reuse
historyList.addEventListener('click', (ev) => {
  const item = ev.target.closest('.history-item');
  if (!item) return;
  const idx = Number(item.dataset.idx);
  const entry = state.history[idx];
  if (!entry) return;

  if (entry.type === 'calc') {
    // Reuse binary expression part if available
    const exprText = entry.text.split('=')[0].trim();
    state.expression = exprText.replace(/\s+/g, '');
    renderDisplay();
    closeDrawer();
  } else if (entry.type === 'conv') {
    // Put binary into converter input for reuse
    binInput.value = entry.bin;
    binInput.dispatchEvent(new Event('input'));
    openDrawer(); // keep drawer open so user sees updated converter also
  }
});

// Clear history
clearHistory.addEventListener('click', () => {
  if (confirm('Clear calculation history?')) {
    state.history = [];
    renderHistory();
  }
});

// Tabs
tabCalc.addEventListener('click', () => {
  tabCalc.classList.add('active');
  tabConv.classList.remove('active');
  convArea.style.display = 'none';
});

tabConv.addEventListener('click', () => {
  tabConv.classList.add('active');
  tabCalc.classList.remove('active');
  convArea.style.display = 'block';
});

// History rendering initially
renderHistory();
convArea.style.display = 'none';

// Memory graph (simple trail effect)
function drawMemoryGraph() {
  const w = (memCanvas.width = memCanvas.offsetWidth);
  const h = (memCanvas.height = 110);
  memCtx.clearRect(0, 0, w, h);

  // Draw faint trailing background lines
  memCtx.fillStyle = getComputedStyle(document.body).getPropertyValue('--bg') || '#0f3460';
  memCtx.fillRect(0, 0, w, h);
  // Draw current memory as a bar
  const max = Math.max(
    ...state.history.filter((x) => x.type === 'calc').map((x) => x.dec),
    1,
    Math.abs(state.memory),
  );
  const val = state.memory;
  const barH = Math.min(h - 20, (Math.abs(val) / (max || 1)) * (h - 20));
  memCtx.fillStyle = getComputedStyle(document.body).getPropertyValue('--btn') || '#e94560';
  memCtx.globalAlpha = 0.15;
  memCtx.fillRect(0, h - 10 - barH, w, barH);
  memCtx.globalAlpha = 1;
  memCtx.font = '12px Inter, Arial';
  memCtx.fillText('Memory', 8, 14);
}

drawMemoryGraph();

// Ensure buttons are not disabled by invisible overlays
(function ensureOverlayPointerBehavior() {
  // Set initial state
  drawerOverlay.classList.remove('open');
  drawer.classList.remove('open');
  drawerOverlay.style.pointerEvents = 'none';
  // Toggle pointer-events via CSS class listener
  const observer = new MutationObserver(() => {
    if (drawerOverlay.classList.contains('open')) {
      drawerOverlay.style.pointerEvents = 'auto';
    } else {
      drawerOverlay.style.pointerEvents = 'none';
    }
  });
  observer.observe(drawerOverlay, { attributes: true, attributeFilter: ['class'] });
})();

// Avoid accidental text selection on double-clicks interfering with clicks
document.addEventListener(
  'mousedown',
  (e) => {
    const btn = e.target.closest('button');
    if (btn) e.preventDefault();
  },
  { passive: false },
);

// Update year in footer
function updateYear() {
  const currentYear = new Date().getFullYear();
  const yearElement = document.getElementById('year');

  if (!yearElement) {
    console.error('Year element not found');
    return;
  }
  yearElement.setAttribute('datetime', currentYear.toString());
  yearElement.textContent = currentYear.toString();
}
updateYear();
