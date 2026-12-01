// 6. Генератор целых чисел: обе границы входят в диапазон.
(() => {
  const form = document.querySelector('#random-form');
  const status = document.querySelector('#random-status');
  form.addEventListener('submit', event => {
    event.preventDefault();
    const min = Number(document.querySelector('#random-min').value);
    const max = Number(document.querySelector('#random-max').value);
    if (!Number.isInteger(min) || !Number.isInteger(max) || Math.abs(min) > 1e9 || Math.abs(max) > 1e9) {
      status.textContent = 'Введите целые числа от −1 000 000 000 до 1 000 000 000.';
      return;
    }
    if (min > max) {
      status.textContent = 'Минимум должен быть меньше или равен максимуму.';
      return;
    }
    const result = Math.floor(Math.random() * (max - min + 1)) + min;
    document.querySelector('#random-result').textContent = String(result);
    status.textContent = 'Получено целое число в диапазоне от ' + min + ' до ' + max + '.';
  });
})();
