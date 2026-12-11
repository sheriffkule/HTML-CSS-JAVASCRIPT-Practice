const { body } = document;

let zoomActivated = false;

window.addEventListener('keydown', (e) => {
  if (e.key.toLowerCase() === 'z' && !e.repeat) {
    zoomActivated = !zoomActivated;
    updateZoom();
  }
});

window.addEventListener('click', () => {
  zoomActivated = !zoomActivated;
  updateZoom();
});

window.addEventListener('mousemove', (e) => {
  const { clientX: x, clientY: y } = e;
  body.dataset.zoomX = x;
  body.dataset.zoomY = y;
  updateZoom();
});

function updateZoom() {
  if (zoomActivated) {
    body.style.transform = 'scale(2)';
    body.style.transformOrigin = `${body.dataset.zoomX || 0}px ${body.dataset.zoomY || 0}px`;
  } else {
    body.style.transform = 'none';
    body.style.removeProperty('transform-origin');
  }
}
