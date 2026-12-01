// 7. Выпадающая навигация. Закрытие снаружи, по Escape и по ссылке.
(() => {
  const root = document.querySelector('.dropdown');
  const button = document.querySelector('#dropdown-toggle');
  const panel = document.querySelector('#dropdown-panel');
  const links = [...panel.querySelectorAll('a')];
  function setOpen(open) {
    panel.hidden = !open;
    button.setAttribute('aria-expanded', String(open));
  }
  button.addEventListener('click', () => setOpen(panel.hidden));
  button.addEventListener('keydown', event => {
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      setOpen(true);
      links[event.key === 'ArrowDown' ? 0 : links.length - 1].focus();
    }
  });
  root.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !panel.hidden) {
      event.preventDefault();
      setOpen(false);
      button.focus();
    }
    const current = links.indexOf(document.activeElement);
    if (current < 0 || !['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault();
    let next = event.key === 'ArrowDown' ? (current + 1) % links.length : (current - 1 + links.length) % links.length;
    if (event.key === 'Home') next = 0;
    if (event.key === 'End') next = links.length - 1;
    links[next].focus();
  });
  links.forEach(link => link.addEventListener('click', () => {
    setOpen(false);
    const heading = document.querySelector(link.hash + ' h2');
    heading.tabIndex = -1;
    heading.focus();
  }));
  document.addEventListener('click', event => {
    if (!root.contains(event.target)) setOpen(false);
  });
  root.addEventListener('focusout', event => {
    if (!root.contains(event.relatedTarget)) setOpen(false);
  });
})();
