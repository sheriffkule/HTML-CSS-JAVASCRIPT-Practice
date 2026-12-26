document.addEventListener('DOMContentLoaded', () => {
  const wordInput = document.getElementById('word-input');
  const solveBtn = document.getElementById('solve-btn');
  const resultsGrid = document.getElementById('results-grid');
  const countElement = document.getElementById('count');
  const loadingElement = document.getElementById('loading');
  const errorElement = document.getElementById('error');
  const sortBy = document.getElementById('sort-by');
  const shuffleBtn = document.getElementById('shuffle-btn');
  const clearBtn = document.getElementById('clear-btn');
  const copyBtn = document.getElementById('copy-btn');
  const saveBtn = document.getElementById('save-btn');
  const yearElement = document.getElementById('year');

  let currentResults = [];
  let solveId = 0;

  if (yearElement) {
    yearElement.dateTime = new Date().getFullYear();
    yearElement.textContent = new Date().getFullYear();
  }

  // Generate all unique anagrams
  function generatePermutations(word) {
    const results = new Set();

    function permute(prefix, remaining) {
      if (!remaining.length) {
        results.add(prefix);
        return;
      }

      for (let i = 0; i < remaining.length; i++) {
        permute(prefix + remaining[i], remaining.slice(0, i) + remaining.slice(i + 1));
      }
    }

    permute('', word);
    results.delete(word);
    return [...results];
  }

  // Filter valid dictionary words
  async function filterDictionaryWords(words) {
    const valid = [];
    const batchSize = 20;

    for (let i = 0; i < words.length; i += batchSize) {
      const batch = words.slice(i, i + batchSize);
      const responses = await Promise.all(batch.map(async (word) => {
        try {
          const res = await fetch(`https://api.datamuse.com/words?sp=${encodeURIComponent(word)}&max=1`);
          if (!res.ok) return null;
          const data = await res.json();
          return data.length && data[0].word.toLowerCase() === word ? word : null;
        } catch {
          return null;
        }
      }));

      valid.push(...responses.filter(Boolean));
    }

    return valid;
  }

  function sortResults(words) {
    return [...words].sort((a, b) => {
      if (sortBy?.value === 'length') {
        return b.length - a.length || a.localeCompare(b);
      }
      return a.localeCompare(b);
    });
  }

  function showError(message) {
    errorElement.textContent = message;
    errorElement.style.display = 'block';
  }

  function clearError() {
    errorElement.textContent = '';
    errorElement.style.display = 'none';
  }

  // Display results
  function displayResults(words) {
    currentResults = sortResults(words);
    resultsGrid.innerHTML = '';

    if (!currentResults.length) {
      resultsGrid.innerHTML = '<div class="anagram-card">No anagrams found.</div>';
      countElement.textContent = '0';
      return;
    }

    countElement.textContent = currentResults.length;

    currentResults.forEach((word) => {
      const card = document.createElement('div');
      card.className = 'anagram-card';
      card.textContent = word;
      card.tabIndex = 0;
      card.setAttribute('role', 'button');
      card.setAttribute('aria-label', `Copy ${word}`);
      card.addEventListener('click', () => copyText(word));
      card.addEventListener('keydown', (event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          copyText(word);
        }
      });
      resultsGrid.appendChild(card);
    });
  }

  async function copyText(text) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        const textarea = document.createElement('textarea');
        textarea.value = text;
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        textarea.remove();
      }
    } catch {
      showError('Could not copy to the clipboard.');
    }
  }

  // Main solve
  async function solve() {
    const currentSolveId = ++solveId;
    resultsGrid.innerHTML = '';
    currentResults = [];
    countElement.textContent = '0';
    const word = wordInput.value.trim().toLowerCase();

    if (word.length < 2) {
      showError('Enter at least 2 letters.');
      loadingElement.style.display = 'none';
      return;
    }

    if (word.length > 8) {
      showError('Maximum 8 letters allowed.');
      loadingElement.style.display = 'none';
      return;
    }

    if (!/^[a-z]+$/.test(word)) {
      showError('Use letters only.');
      loadingElement.style.display = 'none';
      return;
    }

    clearError();
    loadingElement.style.display = 'block';

    try {
      const permutations = generatePermutations(word);
      const dictionaryWords = await filterDictionaryWords(permutations);
      if (currentSolveId !== solveId) return;
      displayResults(dictionaryWords);
    } finally {
      if (currentSolveId === solveId) {
        loadingElement.style.display = 'none';
      }
    }
  }

  solveBtn.addEventListener('click', solve);

  wordInput.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') solve();
  });

  sortBy?.addEventListener('change', () => displayResults(currentResults));

  shuffleBtn?.addEventListener('click', () => {
    const letters = wordInput.value.trim().split('');
    for (let i = letters.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [letters[i], letters[j]] = [letters[j], letters[i]];
    }
    wordInput.value = letters.join('');
  });

  clearBtn?.addEventListener('click', () => {
    solveId++;
    wordInput.value = '';
    currentResults = [];
    resultsGrid.innerHTML = '<p>Enter a word to begin.</p>';
    countElement.textContent = '0';
    clearError();
    loadingElement.style.display = 'none';
    wordInput.focus();
  });

  copyBtn?.addEventListener('click', () => {
    if (!currentResults.length) {
      showError('No results to copy.');
      return;
    }
    clearError();
    copyText(currentResults.join('\n'));
  });

  saveBtn?.addEventListener('click', () => {
    if (!currentResults.length) {
      showError('No results to save.');
      return;
    }
    clearError();
    const blob = new Blob([currentResults.join('\n')], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'anagrams.txt';
    link.click();
    URL.revokeObjectURL(url);
  });

  wordInput.value = 'listen';
});
