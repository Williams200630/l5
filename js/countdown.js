// 1. Таймер. Пересчитываем разницу дат, чтобы задержки вкладки не сбивали отсчёт.
(() => {
  const form = document.querySelector('#countdown-form');
  const input = document.querySelector('#deadline');
  const status = document.querySelector('#countdown-status');
  const fields = ['days', 'hours', 'minutes', 'seconds'].map(id => document.getElementById(id));
  let intervalId = null;
  let deadline = 0;

  function display(milliseconds) {
    let remaining = Math.max(0, Math.ceil(milliseconds / 1000));
    const values = [Math.floor(remaining / 86400)];
    remaining %= 86400;
    values.push(Math.floor(remaining / 3600));
    remaining %= 3600;
    values.push(Math.floor(remaining / 60), remaining % 60);
    fields.forEach((field, index) => {
      field.textContent = String(values[index]).padStart(2, '0');
    });
  }

  function tick() {
    const remaining = deadline - Date.now();
    display(remaining);
    if (remaining <= 0) {
      clearInterval(intervalId);
      intervalId = null;
      status.textContent = 'Время вышло!';
    }
  }

  const tomorrow = new Date(Date.now() + 86400000);
  tomorrow.setMinutes(tomorrow.getMinutes() - tomorrow.getTimezoneOffset());
  input.value = tomorrow.toISOString().slice(0, 16);

  form.addEventListener('submit', event => {
    event.preventDefault();
    const value = new Date(input.value).getTime();
    if (!Number.isFinite(value) || value <= Date.now()) {
      status.textContent = 'Выберите будущую дату и время.';
      return;
    }
    clearInterval(intervalId);
    deadline = value;
    status.textContent = 'Таймер запущен.';
    tick();
    intervalId = setInterval(tick, 250);
  });

  document.querySelector('#countdown-reset').addEventListener('click', () => {
    clearInterval(intervalId);
    intervalId = null;
    display(0);
    status.textContent = 'Таймер сброшен.';
  });
})();
