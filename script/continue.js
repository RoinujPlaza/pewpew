const figure = document.querySelector('.left-figure');

if (figure) {
  figure.addEventListener('mouseenter', () => {
    figure.classList.add('hover');
  });

  figure.addEventListener('mouseleave', () => {
    figure.classList.remove('hover');
  });

  figure.addEventListener('touchstart', () => {
    figure.classList.add('hover');
  });

  figure.addEventListener('touchend', () => {
    figure.classList.remove('hover');
  });

  // Click no longer moves the figure; hover still toggles the swap state.
}
