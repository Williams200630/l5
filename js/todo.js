// 5. To-Do. Создание, выполнение, удаление, фильтры и сохранение задач.
(() => {
  const storageKey = 'js-variant-2-tasks';
  const form = document.querySelector('#todo-form');
  const input = document.querySelector('#task-text');
  const list = document.querySelector('#task-list');
  const status = document.querySelector('#todo-status');
  const filters = [...document.querySelectorAll('[data-filter]')];
  let filter = 'all';
  let tasks = [];
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) || '[]');
    if (Array.isArray(saved)) {
      tasks = saved.filter(task => task && typeof task.id === 'string'
        && typeof task.text === 'string' && typeof task.done === 'boolean');
    }
  } catch {
    status.textContent = 'Сохранённые задачи недоступны. Можно начать новый список.';
  }
  function save() {
    try {
      localStorage.setItem(storageKey, JSON.stringify(tasks));
      status.textContent = '';
    } catch {
      status.textContent = 'Браузер запретил сохранение. Задачи доступны до перезагрузки.';
    }
  }
  function render() {
    list.replaceChildren();
    const visible = tasks.filter(task => filter === 'all' || (filter === 'done' ? task.done : !task.done));
    visible.forEach(task => {
      const row = document.createElement('li');
      const label = document.createElement('label');
      const checkbox = document.createElement('input');
      checkbox.type = 'checkbox';
      checkbox.checked = task.done;
      const text = document.createElement('span');
      text.textContent = task.text;
      checkbox.addEventListener('change', () => {
        task.done = checkbox.checked;
        save();
        render();
      });
      label.append(checkbox, text);
      const remove = document.createElement('button');
      remove.type = 'button';
      remove.textContent = 'Удалить';
      remove.setAttribute('aria-label', 'Удалить задачу «' + task.text + '»');
      remove.addEventListener('click', () => {
        tasks = tasks.filter(item => item.id !== task.id);
        save();
        render();
      });
      row.append(label, remove);
      list.append(row);
    });
    document.querySelector('#todo-empty').hidden = visible.length > 0;
    document.querySelector('#todo-empty').textContent = tasks.length ? 'В этом фильтре нет задач.' : 'Задач пока нет.';
    document.querySelector('#todo-count').textContent = 'Осталось ' + tasks.filter(task => !task.done).length;
    document.querySelector('#clear-done').disabled = !tasks.some(task => task.done);
  }
  form.addEventListener('submit', event => {
    event.preventDefault();
    const text = input.value.trim();
    if (!text) {
      status.textContent = 'Введите текст задачи.';
      input.focus();
      return;
    }
    const id = Date.now().toString(36) + '-' + Math.random().toString(36).slice(2);
    tasks.push({id, text, done: false});
    filter = 'all';
    filters.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.filter === filter)));
    input.value = '';
    save();
    render();
    input.focus();
  });
  filters.forEach(button => button.addEventListener('click', () => {
    filter = button.dataset.filter;
    filters.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
    render();
  }));
  document.querySelector('#clear-done').addEventListener('click', () => {
    tasks = tasks.filter(task => !task.done);
    save();
    render();
  });
  render();
})();
