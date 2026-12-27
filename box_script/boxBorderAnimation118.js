const gridContainer = document.getElementById('sortableGrid');
let draggedItem = null;

// Handle drag start
gridContainer.addEventListener('dragstart', (e) => {
  draggedItem = e.target;
  e.target.style.opacity = '0.5';
});

// Handle drag end
gridContainer.addEventListener('dragend', (e) => {
  e.target.style.opacity = '1';
  draggedItem = null;
});

// Handle dragging over grid items
gridContainer.addEventListener('dragover', (e) => {
  e.preventDefault();
});

// Handle drop
gridContainer.addEventListener('drop', (e) => {
  e.preventDefault();

  const targetItem = e.target;

  if (targetItem && targetItem !== draggedItem && targetItem.classList.contains('grid-item')) {
    const draggedIndex = [...gridContainer.children].indexOf(draggedItem);
    const targetIndex = [...gridContainer.children].indexOf(targetItem);
    if (draggedIndex < targetIndex) {
      gridContainer.insertBefore(draggedItem, targetItem.nextSibling);
    } else {
      gridContainer.insertBefore(draggedItem, targetItem);
    }
  }
});
