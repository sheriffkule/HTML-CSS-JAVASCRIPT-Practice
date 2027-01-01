document.addEventListener('DOMContentLoaded', function () {
  // Canvas setup
  const canvas = document.getElementById('whiteboard');
  const ctx = canvas.getContext('2d');
  let isDrawing = false;
  let currentTool = 'pen';
  let currentColor = '#000000';
  let lineWidth = 5;
  let startX;
  let startY;
  let savedImageData = [];
  let redoImageData = [];
  let currentText = '';
  let currentFont = 'Arial';
  let currentFontSize = 24;

  // UI Elements
  const penTool = document.getElementById('pen-tool');
  const eraserTool = document.getElementById('eraser-tool');
  const textTool = document.getElementById('text-tool');
  const lineTool = document.getElementById('line-tool');
  const rectangleTool = document.getElementById('rectangle-tool');
  const circleTool = document.getElementById('circle-tool');
  const colorOptions = document.querySelectorAll('.color-option');
  const customColor = document.getElementById('custom-color');
  const lineWidthSlider = document.getElementById('line-width');
  const widthValue = document.getElementById('widthValue');
  const textOptions = document.getElementById('text-options');
  const textInput = document.getElementById('text-input');
  const fontFamily = document.getElementById('font-family');
  const fontSize = document.getElementById('font-size');
  const clearBtn = document.getElementById('clear-btn');
  const saveBtn = document.getElementById('save-btn');
  const undoBtn = document.getElementById('undo-btn');
  const redoBtn = document.getElementById('redo-btn');
  const currentToolDisplay = document.getElementById('current-tool');
  const cursorPosition = document.getElementById('cursor-position');
  const saveModal = document.getElementById('save-modal');
  const closeModal = document.querySelector('.close-modal');
  const savePngBtn = document.getElementById('save-png');
  const saveJpegBtn = document.getElementById('save-jpeg');
  const imageName = document.getElementById('image-name');

  // Set canvas size
  function resizeCanvas() {
    const container = document.querySelector('.whiteboard-container');
    canvas.width = container.offsetWidth;
    canvas.height = container.offsetHeight;

    // Redraw the last saved state if exists
    if (savedImageData.length > 0) {
      const img = new Image();
      img.onload = function () {
        ctx.drawImage(img, 0, 0);
      };
      img.src = savedImageData[savedImageData.length - 1];
    } else {
      // Initial white background
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      saveState();
    }
  }

  window.addEventListener('resize', resizeCanvas);
  resizeCanvas();

  // Changing colors on input type range track
document.querySelectorAll('input[type="range"]').forEach((input) => {
  const updateTrack = () => {
    const min = Number.parseFloat(input.min) || 0;
    const max = Number.parseFloat(input.max) || 100;
    const value = Number.parseFloat(input.value);
    const ratio = Math.min(Math.max((value - min) / (max - min), 0), 1);
    const val = ratio * 100;

    input.style.backgroundImage = `linear-gradient(to right, var(--success) 0%, var(--primary) ${val}%, #a0a0c0 ${val}%, #a0a0c0 100%)`;
  };
  input.addEventListener('input', updateTrack);
  updateTrack();
});
});
