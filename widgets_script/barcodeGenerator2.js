document.addEventListener('DOMContentLoaded', function () {
  // DOM Elements
  const barcodeType = document.getElementById('barcodeType');
  const barcodeValue = document.getElementById('barcodeValue');
  const barcodeText = document.getElementById('barcodeText');
  const barcodeWidth = document.getElementById('barcodeWidth');
  const barcodeHeight = document.getElementById('barcodeHeight');
  const barcodeColor = document.getElementById('barcodeColor');
  const barcodeBgColor = document.getElementById('barcodeBgColor');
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
  barcodeWidth.addEventListener('input', () => (widthValue.textContent = barcodeWidth.value));
  barcodeHeight.addEventListener('input', () => (heightValue.textContent = barcodeHeight.value));
  fontSize.addEventListener('input', () => (fontSizeValue.textContent = fontSize.value));

  // Generate barcode on load
  generateBarcode();

  // Event listeners
  generateBtn.addEventListener('click', generateBarcode);
  downloadPngBtn.addEventListener('click', downloadPng);
  downloadSvgBtn.addEventListener('click', downloadSvg);
  savePresetBtn.addEventListener('click', saveCurrentAsPreset);

  // Preset buttons
  presetButtons.forEach((button) => {
    button.addEventListener('click', () => applyPreset(button.dataset.preset));
  });

  // Generate barcode function
  function generateBarcode() {
    const options = {
      format: barcodeType.value,
      width: parseFloat(barcodeWidth.value),
      height: parseInt(barcodeHeight.value),
      displayValue: showText.checked,
      text: barcodeText.checked ? barcodeValue.value : '',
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
      jsBarcode('#barcode', barcodeValue.value, options);

      // Update details
      updateBarcodeDetails();

      // Change text color (requires manual SVG manipulation)
      const svg = document.querySelector('#barcode svg');
      if (svg) {
        const textElements = svg.querySelectorAll('text');
        textElements.forEach((text) => text.setAttribute('fill', textColor.value));
      }
    } catch (error) {
      alert('Error generating barcode: ' + error.message);
      console.error('Barcode generation error:', error);
    }
  }

  // Update barcode details
  function updateBarcodeDetails() {
    detailType.textContent = barcodeType;
    detailValue.textContent = barcodeValue;

    const svg = document.querySelector('#barcode svg');
    if (svg) {
      const width = svg.getAttribute('width');
      const height = svg.getAttribute('height');
      detailDimensions.textContent = `${Math.round(width)}px ${Math.round(height)}px`;
    }

    const now = new Date().toLocaleString();
    detailTime.textContent = now;
  }

  // Download as PNG
  function downloadAsPng() {
    const svg = document.querySelector('#barcode svg');
    if (!svg) return;

    const svgData = new XMLSerializer().serializeToString(svg);
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    const img = new Image();

    img.onload = function () {
      canvas.width = img.width;
      canvas.height = img.height;
      ctx.drawImage(img, 0, 0);

      const pngFile = canvas.toDataURL('image/png');
      const link = document.createElement('a');
      link.download = `barcode-${barcodeType.value}-${Date.now()}.png`;
      link.href = pngFile;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    };

    img.src = 'data:image/svg+xml;base64,' + btoa(encodeURIComponent(svgData));
  }

  // Download as SVG
  function downloadAsSvg() {
    const svg = document.querySelector('#barcode svg');
    if (!svg) return;

    const svgData = new XMLSerializer().serializeToString(svg);
    const blob = new Blob([svgData], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);

    const link = document.createElement('a');
    link.download = `barcode-${barcodeType.value}-${Date.now()}.svg`;
    link.href = url;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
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

    let presets = JSON.parse(localStorage.getItem('barcodePresets') || '[]');
    presets.push(preset);
    localStorage.setItem(`barcodePreset_${presetName}`, JSON.stringify(presets));

    alert(`Preset ${presetName} saved successfully!`);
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
