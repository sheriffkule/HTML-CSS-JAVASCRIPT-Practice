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
});
