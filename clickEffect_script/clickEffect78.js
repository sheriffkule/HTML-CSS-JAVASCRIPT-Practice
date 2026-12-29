document.addEventListener('DOMContentLoaded', function () {
  const textArea = document.querySelector('.text-area');
  const wordCount = document.querySelector('.word-count');
  const keys = document.querySelectorAll('.key');
  const clearBtn = document.getElementById('clear-btn');
  const copyBtn = document.getElementById('copy-btn');
  const speakBtn = document.getElementById('speak-btn');
  const themeSelector = document.getElementById('theme');

  let isShiftActive = false;
  let isCapsActive = false;
  let isCtrActive = false;
  let isAltActive = false;

  if (!textArea || !wordCount || !clearBtn || !copyBtn || !speakBtn || !themeSelector) {
    return;
  }

  // Update word count
  function updateWordCount() {
    const text = textArea.value;
    const words = text.trim() === '' ? 0 : text.trim().split(/\s+/).length;
    const characters = text.length;
    wordCount.textContent = `Words: ${words} | Characters: ${characters}`;
  }

  textArea.addEventListener('input', updateWordCount);

  // Clear text area
  clearBtn.addEventListener('click', function () {
    textArea.value = '';
    textArea.setSelectionRange(0, 0);
    updateWordCount();
    textArea.focus();
  });

  // Copy text to clipboard
  copyBtn.addEventListener('click', async function () {
    let copied = false;
    const selectionStart = textArea.selectionStart;
    const selectionEnd = textArea.selectionEnd;

    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(textArea.value);
        copied = true;
      } catch (error) {
        copied = false;
      }
    }

    if (!copied) {
      textArea.select();
      copied = document.execCommand('copy');
      textArea.setSelectionRange(selectionStart, selectionEnd);
    }

    const originalText = copyBtn.innerHTML;
    copyBtn.innerHTML = copied
      ? '<i class="fas fa-check"></i> Copied!'
      : '<i class="fas fa-exclamation-circle"></i> Copy failed';
    setTimeout(() => {
      copyBtn.innerHTML = originalText;
    }, 2000);
  });

  // Text to speech
  speakBtn.addEventListener('click', function () {
    if ('speechSynthesis' in window && 'SpeechSynthesisUtterance' in window) {
      if (textArea.value.trim() === '') {
        return;
      }
      const utterance = new SpeechSynthesisUtterance(textArea.value);
      utterance.rate = 0.9;
      utterance.pitch = 1;
      speechSynthesis.speak(utterance);

      const originalText = speakBtn.innerHTML;
      speakBtn.innerHTML = '<i class="fas fa-volume-mute"></i> Speaking...';
      utterance.onend = function () {
        speakBtn.innerHTML = originalText;
      };
    } else {
      alert('Text-to-speech is not supported in your browser.');
    }
  });

  // Change theme
  themeSelector.addEventListener('change', function () {
    const theme = this.value;
    document.body.className = '';
    document.body.classList.add(theme + '-theme');
  });

  // Keyboard functionality
  keys.forEach((key) => {
    key.addEventListener('click', function () {
      const keyValue = this.getAttribute('data-key');
      handleKeyPress(keyValue);

      // Add active class for visual feedback
      this.classList.add('active');
      setTimeout(() => {
        this.classList.remove('active');
      }, 150);
    });
  });

  function handleKeyPress(key) {
    switch (key) {
      case 'Backspace':
        deleteBeforeCursor();
        break;
      case 'Tab':
        insertText('\t');
        break;
      case 'Enter':
        insertText('\n');
        break;
      case 'Shift':
        isShiftActive = !isShiftActive;
        toggleShiftKeys();
        break;
      case 'CapsLock':
        isCapsActive = !isCapsActive;
        document.querySelector('.key-caps').classList.toggle('active', isCapsActive);
        toggleShiftKeys();
        break;
      case 'Control':
        isCtrActive = !isCtrActive;
        document.querySelectorAll('.key-ctrl').forEach((ctrlKey) => {
          ctrlKey.classList.toggle('active', isCtrActive);
        });
        break;
      case 'Alt':
        isAltActive = !isAltActive;
        document.querySelectorAll('.key-alt').forEach((altKey) => {
          altKey.classList.toggle('active', isAltActive);
        });
        break;
      case ' ':
        insertText(' ');
        break;
      default:
        if (key.length === 1) {
          let inputValue = key;

          if (isShiftActive || isCapsActive) {
            if (/^[a-z]$/i.test(key)) {
              inputValue = key.toUpperCase();
            } else if (isShiftActive) {
              inputValue = shiftedSymbol(key);
            }
          } else if (/^[A-Z]$/.test(key)) {
            inputValue = key.toLowerCase();
          }
          insertText(inputValue);

          // Deactivate shift after typing a letter (like a real keyboard)
          if (isShiftActive && !isCapsActive) {
            isShiftActive = false;
            toggleShiftKeys();
          }
        }
        break;
    }

    updateWordCount();
    textArea.focus();
  }

  function insertText(text) {
    const start = textArea.selectionStart;
    const end = textArea.selectionEnd;
    textArea.setRangeText(text, start, end, 'end');
  }

  function deleteBeforeCursor() {
    const start = textArea.selectionStart;
    const end = textArea.selectionEnd;

    if (start !== end) {
      textArea.setRangeText('', start, end, 'end');
    } else if (start > 0) {
      textArea.setRangeText('', start - 1, end, 'end');
    }
  }

  function shiftedSymbol(key) {
    const symbols = {
      '`': '~',
      '1': '!',
      '2': '@',
      '3': '#',
      '4': '$',
      '5': '%',
      '6': '^',
      '7': '&',
      '8': '*',
      '9': '(',
      '0': ')',
      '-': '_',
      '=': '+',
      '[': '{',
      ']': '}',
      '\\': '|',
      ';': ':',
      "'": '"',
      ',': '<',
      '.': '>',
      '/': '?'
    };
    return symbols[key] || key;
  }

  function toggleShiftKeys() {
    const shiftKeys = document.querySelectorAll('.key-shift');
    shiftKeys.forEach((key) => {
      key.classList.toggle('active', isShiftActive || isCapsActive);
    });

    keys.forEach((key) => {
      const keyValue = key.getAttribute('data-key');
      if (keyValue && keyValue.length === 1) {
        const symbol = key.querySelector('.key-symbol');
        if (symbol) {
          symbol.style.display = isShiftActive ? 'block' : 'none';
        } else if (/^[a-zA-Z]$/.test(keyValue)) {
          key.textContent = isShiftActive || isCapsActive
            ? keyValue.toUpperCase()
            : keyValue.toLowerCase();
        }
      }
    });
  }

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

  // Initialize
  updateWordCount();
});
