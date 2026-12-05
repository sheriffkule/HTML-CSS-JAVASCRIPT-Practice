document.addEventListener('DOMContentLoaded', function () {
  // Character data with Alt codes (windows)
  const characters = [
    { char: '←', name: 'Left Arrow', code: '&larr;', altCode: 'Alt+27', category: 'arrows' },
    { char: '→', name: 'Right Arrow', code: '&rarr;', altCode: 'Alt+26', category: 'arrows' },
    { char: '↑', name: 'Up Arrow', code: '&uarr;', altCode: 'Alt+24', category: 'arrows' },
    { char: '↓', name: 'Down Arrow', code: '&darr;', altCode: 'Alt+25', category: 'arrows' },
    { char: '↔', name: 'Left-Right Arrow', code: '&harr;', altCode: 'Alt+29', category: 'arrows' },
    { char: '€', name: 'Euro', code: '&euro;', altCode: 'Alt+0128', category: 'currency' },
    { char: '£', name: 'Pound', code: '&pound;', altCode: 'Alt+0163', category: 'currency' },
    { char: '¥', name: 'Yen', code: '&yen;', altCode: 'Alt+0165', category: 'currency' },
    { char: '¢', name: 'Cent', code: '&cent;', altCode: 'Alt+0162', category: 'currency' },
    { char: '∑', name: 'Summation', code: '&sum;', altCode: 'Alt+8721', category: 'math' },
    { char: '∞', name: 'Infinity', code: '&infin;', altCode: 'Alt+8734', category: 'math' },
    { char: '√', name: 'Square Root', code: '&radic;', altCode: 'Alt+8730', category: 'math' },
    { char: '≠', name: 'Not Equal', code: '&ne;', altCode: 'Alt+8800', category: 'math' },
    { char: '≈', name: 'Almost Equal', code: '&asymp;', altCode: 'Alt+8776', category: 'math' },
    { char: '≤', name: 'Less-Than or Equal', code: '&le;', altCode: 'Alt+8804', category: 'math' },
    { char: '≥', name: 'Greater-Than or Equal', code: '&ge;', altCode: 'Alt+8805', category: 'math' },
    { char: '±', name: 'Plus-Minus', code: '&plusmn;', altCode: 'Alt+0177', category: 'math' },
    { char: '©', name: 'Copyright', code: '&copy;', altCode: 'Alt+0169', category: 'symbols' },
    { char: '®', name: 'Registered', code: '&reg;', altCode: 'Alt+0174', category: 'symbols' },
    { char: '™', name: 'Trademark', code: '&trade;', altCode: 'Alt+0153', category: 'symbols' },
    { char: '•', name: 'Bullet', code: '&bull;', altCode: 'Alt+0149', category: 'symbols' },
    { char: '…', name: 'Ellipsis', code: '&hellip;', altCode: 'Alt+0133', category: 'punctuation' },
    { char: '«', name: 'Left Double Angle', code: '&laquo;', altCode: 'Alt+0171', category: 'punctuation' },
    { char: '»', name: 'Right Double Angle', code: '&raquo;', altCode: 'Alt+0187', category: 'punctuation' },
    { char: '♠', name: 'Spade', code: '&spades;', altCode: 'Alt+9824', category: 'shapes' },
    { char: '♣', name: 'Club', code: '&clubs;', altCode: 'Alt+9827', category: 'shapes' },
    { char: '♥', name: 'Heart', code: '&hearts;', altCode: 'Alt+9829', category: 'shapes' },
    { char: '♦', name: 'Diamond', code: '&diams;', altCode: 'Alt+9830', category: 'shapes' },
    { char: '★', name: 'Black Star', code: '&starf;', altCode: 'Alt+9733', category: 'shapes' },
    { char: '☆', name: 'White Star', code: '&star;', altCode: 'Alt+9734', category: 'shapes' },
    { char: '☺', name: 'Smiling Face', code: '&#9786;', altCode: 'Alt+1', category: 'emoji' },
    { char: '☻', name: 'Black Smiling Face', code: '&#9787;', altCode: 'Alt+2', category: 'emoji' },
    { char: 'α', name: 'Greek Alpha', code: '&alpha;', altCode: 'Alt+945', category: 'greek' },
    { char: 'β', name: 'Greek Beta', code: '&beta;', altCode: 'Alt+946', category: 'greek' },
    { char: 'γ', name: 'Greek Gamma', code: '&gamma;', altCode: 'Alt+947', category: 'greek' },
    { char: 'δ', name: 'Greek Delta', code: '&delta;', altCode: 'Alt+948', category: 'greek' },
    { char: 'ñ', name: 'Small N with Tilde', code: '&ntilde;', altCode: 'Alt+0241', category: 'latin' },
    { char: 'Ñ', name: 'Capital N with Tilde', code: '&Ntilde;', altCode: 'Alt+0209', category: 'latin' },
    { char: 'é', name: 'Small E with Acute', code: '&eacute;', altCode: 'Alt+0233', category: 'latin' },
    { char: 'É', name: 'Capital E with Acute', code: '&Eacute;', altCode: 'Alt+0201', category: 'latin' },
    { char: 'ü', name: 'Small U with Diaeresis', code: '&uuml;', altCode: 'Alt+0252', category: 'latin' },
    { char: 'Ü', name: 'Capital U with Diaeresis', code: '&Uuml;', altCode: 'Alt+0220', category: 'latin' },
  ];

  // DOM Elements
  const themeToggle = document.getElementById('themeToggle');
  const charactersContainer = document.getElementById('charactersContainer');
  const searchInput = document.getElementById('searchInput');
  const categorySelect = document.getElementById('categorySelect');
  const toast = document.getElementById('toast');

  // State
  let currentCategory = 'all';
  let toastTimeout;

  // Initialize the app
  function init() {
    renderCharacters();
    setupEventListeners();
  }

  // Set up event listeners
  function setupEventListeners() {
    // Search functionality
    searchInput.addEventListener('input', debounce(handleSearch, 300));

    // Category filtering
    categorySelect.addEventListener('change', () => {
      currentCategory = categorySelect.value;
      renderCharacters();
    });
  }

  // Handle search input
  function handleSearch() {
    renderCharacters();
  }

  // Render characters based on current state
  function renderCharacters() {
    const searchTerm = searchInput.value.trim().toLowerCase();

    // Filter characters based on search and category
    const filteredCharacters = characters.filter((char) => {
      const matchesSearch =
        char.char.toLowerCase().includes(searchTerm) ||
        char.name.toLowerCase().includes(searchTerm) ||
        char.code.toLowerCase().includes(searchTerm) ||
        char.altCode.toLowerCase().includes(searchTerm);
      const matchesCategory = currentCategory === 'all' || char.category === currentCategory;

      return matchesSearch && matchesCategory;
    });

    // Char container
    charactersContainer.innerHTML = '';

    // Show empty state if no characters found
    if (filteredCharacters.length === 0) {
      const emptyState = document.createElement('div');
      emptyState.className = 'empty-state';
      emptyState.innerHTML = `
        <i class="fas fa-meh"></i>
        <h3>No characters found</h3>
        <p>Try a different search or category.</p>
      `;
      charactersContainer.appendChild(emptyState);
      return;
    }

    // Render characters
    filteredCharacters.forEach((char) => {
      const card = document.createElement('div');
      card.className = 'character-card';
      card.innerHTML = `
        <div class="character-char">${char.char}</div>
        <div class="character-name">${char.name}</div>
        <div class="character-code">${char.code}</div>
        <div class="character-altCode">${char.altCode}</div>
        <button class="copy-btn" data-char="${char.char}"><i class="fas fa-copy"></i> Copy</button>
      `;

      charactersContainer.appendChild(card);
    });

    // Add click event to copy buttons
    document.querySelectorAll('.copy-btn').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        copyToClipboard(btn.dataset.char);
      });
    });

    // Add a click event to cards for copying
    document.querySelectorAll('.character-card').forEach((card) => {
      card.addEventListener('click', () => {
        const char = card.querySelector('.character-char').textContent;
        copyToClipboard(char);
      });
    });
  }

  // Copy character to clipboard
  function copyToClipboard(char) {
    if (!navigator.clipboard?.writeText) {
      showToast('Clipboard access is unavailable in this browser.');
      return;
    }

    navigator.clipboard.writeText(char)
      .then(() => {
        showToast(`Copied "${char}" to clipboard.`);
      })
      .catch((error) => {
        console.error('Failed to copy: ', error);
        showToast('Failed to copy character!');
      });
  }

  // Show toast message
  function showToast(message) {
    toast.textContent = message;
    toast.classList.add('show');

    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
      toast.classList.remove('show');
    }, 3000);
  }

  // Debounce function for search
  function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
      const later = () => {
        clearTimeout(timeout);
        func(...args);
      };
      clearTimeout(timeout);
      timeout = setTimeout(later, wait);
    };
  }

  function applyTheme(theme) {
    const isDark = theme === 'dark';
    const iconClass = isDark ? 'fa-sun' : 'fa-moon';

    document.body.classList.toggle('dark-mode', isDark);
    themeToggle.innerHTML = `<i class="fas ${iconClass}" aria-hidden="true"></i>`;
    themeToggle.setAttribute('aria-label', `Switch to ${isDark ? 'dark' : 'light'} mode`);
    themeToggle.setAttribute('aria-pressed', String(isDark));
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
    localStorage.setItem('themeToggleIcon', iconClass);
  }

  // Restore theme and matching icon
  const savedTheme = localStorage.getItem('theme');
  const savedIcon = localStorage.getItem('themeToggleIcon');
  const initialTheme =
    savedTheme === 'dark' || savedTheme === 'light'
      ? savedTheme
      : savedIcon === 'fa-sun'
        ? 'dark'
        : 'light';
  applyTheme(initialTheme);

  themeToggle.addEventListener('click', () => {
    applyTheme(document.body.classList.contains('dark-mode') ? 'light' : 'dark');
  });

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

  // Start the app
  init();
});
