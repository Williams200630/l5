// 3. Слайдер. Кнопки, точки, клавиатура и отключаемый автопоказ.
(() => {
  const region = document.querySelector('.slider');
  const slides = [...region.querySelectorAll('.slide')];
  const dots = [...document.querySelectorAll('.slide-dots button')];
  const autoplay = document.querySelector('#autoplay');
  let current = 0;
  let intervalId = null;
  let playing = false;

  function show(index, announce = true) {
    current = (index + slides.length) % slides.length;
    slides.forEach((slide, position) => {
      slide.hidden = position !== current;
      if (position === current) dots[position].setAttribute('aria-current', 'true');
      else dots[position].removeAttribute('aria-current');
    });
    document.querySelector('#slide-counter').textContent = `${current + 1} / ${slides.length}`;
    if (announce) document.querySelector('#slide-status').textContent = slides[current].querySelector('figcaption').textContent;
  }

  function stopInterval() {
    clearInterval(intervalId);
    intervalId = null;
  }
  function startInterval() {
    stopInterval();
    if (playing && !document.hidden) {
      intervalId = setInterval(() => show(current + 1, false), 4000);
    }
  }
  function manual(index) {
    show(index);
    playing = false;
    autoplay.setAttribute('aria-pressed', 'false');
    autoplay.textContent = 'Автопоказ';
    stopInterval();
  }
  region.querySelector('.previous').addEventListener('click', () => manual(current - 1));
  region.querySelector('.next').addEventListener('click', () => manual(current + 1));
  dots.forEach((dot, index) => dot.addEventListener('click', () => manual(index)));
  region.addEventListener('keydown', event => {
    if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
    event.preventDefault();
    manual(current + (event.key === 'ArrowRight' ? 1 : -1));
  });
  autoplay.addEventListener('click', () => {
    playing = !playing;
    autoplay.setAttribute('aria-pressed', String(playing));
    autoplay.textContent = playing ? 'Остановить' : 'Автопоказ';
    startInterval();
  });
  region.addEventListener('mouseenter', stopInterval);
  region.addEventListener('mouseleave', startInterval);
  region.addEventListener('focusin', stopInterval);
  region.addEventListener('focusout', event => {
    if (!region.contains(event.relatedTarget)) startInterval();
  });
  document.addEventListener('visibilitychange', startInterval);
})();
