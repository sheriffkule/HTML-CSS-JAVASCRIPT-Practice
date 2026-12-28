document.addEventListener('DOMContentLoaded', function () {
  const textArea = document.querySelector('.text-area');
  const wordCount = document.querySelector('.word-count');
  const keys = document.querySelectorAll('.key');
  const clearBtn = document.getElementById('clear-btn');
  const copyBtn = document.getElementById('copy-btn');
  const speakBtn = document.getElementById('.speak-btn');
  const themeSelector = document.getElementById('theme');

  let isShiftActive = false;
  let isCapsActive = false;
  let isCtrActive = false;
  let isAltActive = false;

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
    updateWordCount();
  });

  // Copy text to clipboard
  copyBtn.addEventListener('click', function () {
    textArea.select();
    document.execCommand('copy');

    // Visual feedback
    const originalText = copyBtn.innerHTML;
    copyBtn.innerHTML = '<i class="fas fa-check"></i> Copied!';
    setTimeout(() => {
      copyBtn.innerHTML = originalText;
    }, 2000);
  });

  // Text to speech
  speakBtn.addEventListener('click', function () {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(textArea.value);
      utterance.rate = 0.9;
      utterance.pitch = 1;
      speechSynthesis.speak(utterance);

      // Visual feedback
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
    let inputValue = '';

    switch (key) {
      case 'Backspace':
        textArea.value = textArea.value.slice(0, -1);
        break;
      case 'Tab':
        inputValue = '/t';
        textArea.value += inputValue;
        break;
      case 'Enter':
        inputValue = '/n';
        textArea.value += inputValue;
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
        document.querySelectorAll('.key.ctrl').forEach((ctrlKey) => {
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
        inputValue = ' ';
        textArea.value += inputValue;
        break;
      default:
        if (key.length === 1) {
          if (isShiftActive || isCapsActive) {
            inputValue = key.toUpperCase();
          } else {
            inputValue = key.toLowerCase();
          }
          textArea.value += inputValue;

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
});
