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
    (s) => ({ '&': '&amp;', '<': '&alt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[s],
  );
}

// Calculation
function tryCalculate() {
  const parts = state.expression.split(/([+\-*/])/);
  if (parts.length < 3) return;
  const a = parseInt(parts[0], 2);
  const op = parts[1];
  const b = parseInt(parts[2], 2);
  if (Number.isNaN(a) || Number.isNaN(b)) {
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
      setResultText('Error', 'NaN');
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
  if (/^[01]+$/.text(v)) {
    binOut.textContent = parseInt(v, 2);
    pushHistoryIfNew('conv', v);
  } else {
    binOut.textContent = v ? 'Invalid binary' : '';
  }
});

decInput.addEventListener('input', () => {
  const v = decInput.value.trim();
  if (v !== '' && !isNaN(v) && Number(v >= 0 && v <= 0x7fffffff)) {
    decOut.textContent = Number(v).toString(2);
    pushHistoryIfNew('conv', Number(v).toString(2));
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
    const last = displayRes.textContent.split('=')[1];
    const dec = last ? parseInt(last.trim()) : NaN;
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
    const last = displayRes.textContent.split('=')[1];
    const dec = last ? parseInt(last.trim()) : NaN;
    if (Number.isFinite(dec)) {
      state.memory -= dec;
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
    if (/[01+\-*/]/.text(val)) {
      state.expression += val;
    }
  }
  renderDisplay();
});
