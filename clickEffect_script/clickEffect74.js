document.addEventListener('DOMContentLoaded', () => {
  const reloadButton = document.querySelector('.reloadBtn');

  if (!reloadButton) {
    return;
  }

  reloadButton.addEventListener('click', () => {
    if (document.body.classList.contains('not-loaded')) {
      document.body.classList.remove('not-loaded');
      reloadButton.textContent = 'Reload Page';
    } else {
      window.location.reload();
    }
  });
});
