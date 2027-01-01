/* Independent image carousels with simple Previous/Next controls. */
document.querySelectorAll('.carousel').forEach((carousel) => {
  const slides = Array.from(carousel.querySelectorAll('.slide'));
  const controls = carousel.querySelector('.carousel-controls');
  const status = carousel.querySelector('.slide-status');
  if (!slides.length) return;
  let current = 0;
  function show(index) {
    current = (index + slides.length) % slides.length;
    slides.forEach((slide, i) => { slide.hidden = i !== current; });
    status.textContent = `${current + 1} of ${slides.length}`;
  }
  carousel.querySelector('.prev').addEventListener('click', () => show(current - 1));
  carousel.querySelector('.next').addEventListener('click', () => show(current + 1));
  controls.hidden = false;
  show(0);
});
