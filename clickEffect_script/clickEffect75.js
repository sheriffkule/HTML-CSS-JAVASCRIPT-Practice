document.addEventListener('DOMContentLoaded', () => {
  const readMoreBtn = document.querySelector('.read-more-btn');
  const moreText = document.querySelector('.more-text');
  const dots = document.querySelector('.dots');

  readMoreBtn.addEventListener('click', () => {
    if (moreText.style.display === 'none' || !moreText.style.display) {
      moreText.style.display = 'inline';
      dots.style.display = 'none';
      readMoreBtn.innerHTML = 'Read less &#x25b2';
    } else {
      moreText.style.display = 'none';
      dots.style.display = 'inline';
      readMoreBtn.innerHTML = 'Read more &#x25bc';
    }
  });
});
