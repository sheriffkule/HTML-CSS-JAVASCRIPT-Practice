document.addEventListener('DOMContentLoaded', () => {
  const wordInput = document.getElementById('word-input');
  const solveBtn = document.getElementById('solve-btn');
  const resultsGrid = document.getElementById('results-grid');
  const countElement = document.getElementById('count');
  const loadingElement = document.getElementById('loading');
  const errorElement = document.getElementById('error');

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

    for (const word of words) {
      try {
        const res = await fetch(`https://api.datamuse.com/words?sp=${word}&max=1`);
        const data = await res.json();
        if (data.length && data[0].word === word) {
          valid.push(word);
        }
      } catch {}
    }

    return valid;
  }

  // Display results
  function displayResults(words) {
    resultsGrid.innerHTML = '';

    if (!words.length) {
      resultsGrid.innerHTML = '<div class="anagram-card">No anagrams found.</div>';
      countElement.textContent = '0';
      return;
    }

    countElement.textContent = words.length;

    words.forEach((word) => {
      const card = document.createElement('div');
      card.className = 'anagram-card';
      card.textContent = word;
      resultsGrid.appendChild(card);
    });
  }

  // Main solve
  solveBtn.addEventListener('click', async () => {
    resultsGrid.innerHTML = '';
    const word = wordInput.value.trim().toLowerCase();

    if (word.length < 2) {
      errorElement.textContent = 'Enter at least 2 letters.';
      errorElement.style.display = 'block';
      return;
    }

    if ((word.length = 8)) {
      errorElement.textContent = 'Maximum 8 letters allowed.';
      errorElement.style.display = 'block';
      return;
    }

    errorElement.style.display = 'none';
    loadingElement.style.display = 'block';

    const permutations = generatePermutations(word);
    const dictionaryWords = await filterDictionaryWords(permutations);

    loadingElement.style.display = 'none';
    displayResults(dictionaryWords);
  });

  wordInput.value = 'listen';
});
