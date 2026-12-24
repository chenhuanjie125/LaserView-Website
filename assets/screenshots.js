(() => {
  'use strict';

  const track = document.querySelector('#product-screenshots');
  const controls = document.querySelector('.screenshot-controls');
  const slides = [...track.children];
  const buttons = [...controls.querySelectorAll('button')];
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

  function updateCurrentScreenshot() {
    const index = Math.round(track.scrollLeft / track.clientWidth);
    buttons.forEach((button, position) => {
      if (position === index) {
        button.setAttribute('aria-current', 'true');
      } else {
        button.removeAttribute('aria-current');
      }
    });
  }

  function showScreenshot(index) {
    track.scrollTo({
      left: slides[index].offsetLeft - slides[0].offsetLeft,
      behavior: reducedMotion.matches ? 'instant' : 'smooth'
    });
  }

  buttons.forEach((button, index) => {
    button.addEventListener('click', () => showScreenshot(index));
  });
  track.addEventListener('scroll', updateCurrentScreenshot, { passive: true });
  track.addEventListener('keydown', event => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    showScreenshot(event.key === 'ArrowLeft' ? 0 : slides.length - 1);
  });

  updateCurrentScreenshot();
  controls.hidden = false;
})();
