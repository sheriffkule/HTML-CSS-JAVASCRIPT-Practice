document.addEventListener('DOMContentLoaded', function () {
  // DOM Elements
  const barcodeType = document.getElementById('barcodeType');
  const barcodeValue = document.getElementById('barcodeValue');
  const barcodeText = document.getElementById('barcodeText');
  const barcodeWidth = document.getElementById('barcodeWidth');
  const barcodeHeight = document.getElementById('barcodeHeight');
  const barcodeColor = document.getElementById('barcodeColor');
  const barcodeColorValue = document.getElementById('barcodeColorValue')
  const barcodeBgColor = document.getElementById('barcodeBgColor');
  const barcodeBgColorValue = document.getElementById('barcodeBgColorValue')
  const textColor = document.getElementById('textColor');
  const fontSize = document.getElementById('fontSize');
  const showText = document.getElementById('showText');
  const addQuietZone = document.getElementById('addQuietZone');
  const generateBtn = document.getElementById('generateBtn');
  const downloadPngBtn = document.getElementById('downloadPngBtn');
  const downloadSvgBtn = document.getElementById('downloadSvgBtn');
  const savePresetBtn = document.getElementById('savePresetBtn');
  const themeToggle = document.getElementById('themeToggle');
  const widthValue = document.getElementById('widthValue');
  const heightValue = document.getElementById('heightValue');
  const fontSizeValue = document.getElementById('fontSizeValue');
  const detailType = document.getElementById('detailType');
  const detailValue = document.getElementById('detailValue');
  const detailDimensions = document.getElementById('detailDimensions');
  const detailTime = document.getElementById('detailTime');
  const presetButtons = document.querySelectorAll('.btn-preset');

  // Theme toggle
  themeToggle.addEventListener('click', toggleTheme);

  // Range value displays
  barcodeWidth.addEventListener('input', () => (widthValue.textContent = `${barcodeWidth.value}px`));
  barcodeHeight.addEventListener('input', () => (heightValue.textContent = `${barcodeHeight.value}px`));
  fontSize.addEventListener('input', () => (fontSizeValue.textContent = `${fontSize.value}px`));
  textColor.addEventListener('input', updateTextColor);
  barcodeColor.addEventListener('change', () => barcodeColorValue.textContent = barcodeColor.value)
  barcodeBgColor.addEventListener('change', () => barcodeBgColorValue.textContent = barcodeBgColor.value)

  // Generate barcode on load
  generateBarcode();

  // Event listeners
  generateBtn.addEventListener('click', generateBarcode);
  downloadPngBtn.addEventListener('click', downloadAsPng);
  downloadSvgBtn.addEventListener('click', downloadAsSvg);
  savePresetBtn.addEventListener('click', saveCurrentAsPreset);

  // Preset buttons
  presetButtons.forEach((button) => {
    button.addEventListener('click', () => applyPreset(button.dataset.preset));
  });

  // Generate barcode function
  function generateBarcode() {
    if (typeof JsBarcode !== 'function') {
      alert('Barcode library could not be loaded.');
      return;
    }

    const value = barcodeValue.value.trim();
    if (!value) {
      alert('Enter a value to generate the barcode.');
      barcodeValue.focus();
      return;
    }

    const customText = barcodeText.value.trim();
    const options = {
      format: barcodeType.value,
      width: parseFloat(barcodeWidth.value),
      height: parseInt(barcodeHeight.value),
      displayValue: showText.checked,
      text: showText.checked ? customText || value : '',
      fontOptions: 'bold',
      font: 'Arial',
      textAlign: 'center',
      textPosition: 'bottom',
      textMargin: 5,
      fontSize: parseInt(fontSize.value),
      background: barcodeBgColor.value,
      lineColor: barcodeColor.value,
      margin: addQuietZone.checked ? 10 : 0,
      marginTop: addQuietZone.checked ? 10 : 0,
      marginBottom: addQuietZone.checked ? 10 : 0,
      marginLeft: addQuietZone.checked ? 10 : 0,
      marginRight: addQuietZone.checked ? 10 : 0,
    };

    try {
      JsBarcode('#barcode', value, options);

      // Update details
      updateBarcodeDetails();
      updateTextColor();
    } catch (error) {
      alert('Error generating barcode: ' + error.message);
      console.error('Barcode generation error:', error);
    }
  }

  // Update barcode details
  function updateBarcodeDetails() {
    detailType.textContent = barcodeType.value;
    detailValue.textContent = barcodeValue.value.trim();

    const svg = document.getElementById('barcode');
    if (svg) {
      const width = svg.getAttribute('width');
      const height = svg.getAttribute('height');
      detailDimensions.textContent = `${Math.round(parseFloat(width))}px • ${Math.round(parseFloat(height))}px`;
    }

    const now = new Date().toLocaleString();
    detailTime.textContent = now;
  }

  function getBarcodeSvg() {
    const svg = document.getElementById('barcode');
    return svg && svg.querySelector('rect, path') ? svg : null;
  }

  function serializeBarcodeSvg(svg) {
    const standaloneSvg = svg.cloneNode(true);
    standaloneSvg.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
    standaloneSvg.setAttribute('xmlns:xlink', 'http://www.w3.org/1999/xlink');
    return new XMLSerializer().serializeToString(standaloneSvg);
  }

  function updateTextColor() {
    const svg = document.getElementById('barcode');
    if (!svg) return;

    svg.querySelectorAll('text').forEach((text) => {
      text.setAttribute('fill', textColor.value);
      text.style.fill = textColor.value;
    });
  }

  function downloadBlob(blob, filename) {
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.download = filename;
    link.href = url;
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  // Download as PNG
  function downloadAsPng() {
    const svg = getBarcodeSvg();
    if (!svg) {
      alert('Generate a barcode before downloading.');
      return;
    }

    const svgUrl = URL.createObjectURL(new Blob([serializeBarcodeSvg(svg)], { type: 'image/svg+xml;charset=utf-8' }));
    const image = new Image();
    image.onload = () => {
      URL.revokeObjectURL(svgUrl);
      const canvas = document.createElement('canvas');
      canvas.width = image.naturalWidth || parseFloat(svg.getAttribute('width'));
      canvas.height = image.naturalHeight || parseFloat(svg.getAttribute('height'));
      const context = canvas.getContext('2d');
      if (!context || !canvas.width || !canvas.height) {
        alert('Unable to create the PNG download.');
        return;
      }

      context.drawImage(image, 0, 0, canvas.width, canvas.height);
      canvas.toBlob((blob) => {
        if (!blob) {
          alert('Unable to create the PNG download.');
          return;
        }
        downloadBlob(blob, `barcode-${barcodeType.value}-${Date.now()}.png`);
      }, 'image/png');
    };
    image.onerror = () => {
      URL.revokeObjectURL(svgUrl);
      alert('Unable to create the PNG download.');
    };
    image.src = svgUrl;
  }

  // Download as SVG
  function downloadAsSvg() {
    const svg = getBarcodeSvg();
    if (!svg) {
      alert('Generate a barcode before downloading.');
      return;
    }

    const blob = new Blob([serializeBarcodeSvg(svg)], { type: 'image/svg+xml;charset=utf-8' });
    downloadBlob(blob, `barcode-${barcodeType.value}-${Date.now()}.svg`);
  }

  // Save current settings as preset
  function saveCurrentAsPreset() {
    const presetName = prompt('Enter a name for this preset:');
    if (!presetName) return;

    const preset = {
      type: barcodeType.value,
      value: barcodeValue.value,
      text: barcodeText.value,
      width: barcodeWidth.value,
      height: barcodeHeight.value,
      color: barcodeColor.value,
      bgColor: barcodeBgColor.value,
      textColor: textColor.value,
      fontSize: fontSize.value,
      showText: showText.checked,
      quietZone: addQuietZone.checked,
    };

    try {
      localStorage.setItem(`barcodePreset_${presetName}`, JSON.stringify(preset));

      let presetNames = JSON.parse(localStorage.getItem('barcodePresets') || '[]');
      if (!Array.isArray(presetNames)) presetNames = [];
      if (!presetNames.includes(presetName)) {
        presetNames.push(presetName);
        localStorage.setItem('barcodePresets', JSON.stringify(presetNames));
      }
    } catch (error) {
      alert('Unable to save this preset.');
      console.error('Preset save error:', error);
      return;
    }

    alert(`Preset ${presetName} saved successfully!`);
  }

  // Apply preset
  function applyPreset(presetName) {
    const presetKey = `barcodePreset_${presetName}`;
    let preset;

    // Build-in presets
    if (presetName === 'retail') {
      preset = {
        type: 'EAN13',
        value: '123456789012',
        text: 'PRODUCT-123',
        width: 2,
        height: 100,
        color: '#000000',
        bgColor: '#ffffff',
        textColor: '#000000',
        fontSize: 16,
        showText: true,
        quietZone: true,
      };
    } else if (presetName === 'shipping') {
      preset = {
        type: 'CODE128',
        value: 'SHIP-' + Math.floor(Math.random() * 10000),
        text: '',
        width: 2.5,
        height: 80,
        color: '#0066cc',
        bgColor: '#ffffff',
        textColor: '#0066cc',
        fontSize: 14,
        showText: false,
        quietZone: true,
      };
    } else if (presetName === 'inventory') {
      preset = {
        type: 'CODE39',
        value: 'INV-' + Math.floor(Math.random() * 100000),
        text: 'INVENTORY',
        width: 1.5,
        height: 120,
        color: '#333333',
        bgColor: '#f0f0f0',
        textColor: '#333333',
        fontSize: 18,
        showText: true,
        quietZone: false,
      };
    } else {
      // Try to load from localStorage
      const presetData = localStorage.getItem(presetKey);
      if (!presetData) {
        alert(`Preset ${presetName} not found!`);
        return;
      }
      try {
        preset = JSON.parse(presetData);
        if (Array.isArray(preset)) preset = preset[preset.length - 1];
      } catch (error) {
        alert(`Preset ${presetName} is invalid!`);
        console.error('Preset load error:', error);
        return;
      }
    }

    // Apply preset values
    barcodeType.value = preset.type;
    barcodeValue.value = preset.value;
    barcodeText.value = preset.text || '';
    barcodeWidth.value = preset.width;
    barcodeHeight.value = preset.height;
    barcodeColor.value = preset.color;
    barcodeBgColor.value = preset.bgColor;
    textColor.value = preset.textColor;
    fontSize.value = preset.fontSize;
    showText.checked = preset.showText;
    addQuietZone.checked = preset.quietZone;

    // Update displayed values
    widthValue.textContent = preset.width;
    heightValue.textContent = preset.height;
    fontSizeValue.textContent = preset.fontSize;
    generateBarcode();
  }

  // Toggle theme
  function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', newTheme);

    // Update icon
    const icon = themeToggle.querySelector('i');
    icon.className = newTheme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';

    // save preferences
    localStorage.setItem('themePreference', newTheme);
  }

  // Check for saved theme preference
  const savedTheme = localStorage.getItem('themePreference');
  if (savedTheme) {
    document.documentElement.setAttribute('data-theme', savedTheme);
    const icon = themeToggle.querySelector('i');
    icon.className = savedTheme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
  } else {
    const icon = themeToggle.querySelector('i');
    icon.className = 'fas fa-sun';
  }

  // Changing colors on input type range track
  document.querySelectorAll('input[type="range"]').forEach((input) => {
    const updateTrack = () => {
      const min = parseFloat(input.min) || 0;
      const max = parseFloat(input.max) || 100;
      const value = parseFloat(input.value);
      const ratio = Math.min(Math.max((value - min) / (max - min), 0), 1);
      const val = ratio * 100;

      input.style.backgroundImage = `linear-gradient(to right, var(--primary) 0%, var(--success) ${val}%, var(--light) ${val}%, var(--light) 100%)`;
    };
    input.addEventListener('input', updateTrack);
    updateTrack();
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
});
