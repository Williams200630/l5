// 2. Аккордеон. Одновременно открыт максимум один блок.
(() => {
  const buttons = [...document.querySelectorAll('.accordion-item button')];
  function setExpanded(button, expanded) {
    button.setAttribute('aria-expanded', String(expanded));
    button.querySelector('span').textContent = expanded ? '−' : '+';
    document.getElementById(button.getAttribute('aria-controls')).hidden = !expanded;
  }
  buttons.forEach((button, index) => {
    button.addEventListener('click', () => {
      const open = button.getAttribute('aria-expanded') !== 'true';
      buttons.forEach(item => setExpanded(item, item === button && open));
    });
    button.addEventListener('keydown', event => {
      let next = index;
      switch (event.key) {
        case 'ArrowDown': next = (index + 1) % buttons.length; break;
        case 'ArrowUp': next = (index - 1 + buttons.length) % buttons.length; break;
        case 'Home': next = 0; break;
        case 'End': next = buttons.length - 1; break;
        default: return;
      }
      event.preventDefault();
      buttons[next].focus();
    });
  });
})();
