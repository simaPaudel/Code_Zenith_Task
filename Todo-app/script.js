(() => {
  // State
  const STORAGE_KEY = 'todo-list-v1';
  let todos = loadTodos();
  let currentFilter = 'all'; // 'all' | 'active' | 'completed'

  // Elements
  const form = document.getElementById('todo-form');
  const input = document.getElementById('new-todo');
  const list = document.getElementById('todo-list');
  const countEl = document.getElementById('count');
  const filterButtons = document.querySelectorAll('.filter-btn');
  const clearCompletedBtn = document.getElementById('clear-completed');

  // Init
  render();

  // Event: Add new todo
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const title = input.value.trim();
    if (!title) return;
    addTodo(title);
    input.value = '';
    input.focus();
  });

  // Event: Filter buttons
  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      currentFilter = btn.dataset.filter;
      filterButtons.forEach(b => b.classList.toggle('active', b === btn));
      render();
    });
  });

  // Event: Clear completed
  clearCompletedBtn.addEventListener('click', () => {
    todos = todos.filter(t => !t.completed);
    saveTodos();
    render();
  });

  // Event delegation for list actions
  list.addEventListener('click', (e) => {
    const item = e.target.closest('.todo-item');
    if (!item) return;
    const id = item.dataset.id;

    if (e.target.matches('.complete')) {
      toggleComplete(id);
    } else if (e.target.matches('.delete')) {
      deleteTodo(id);
    } else if (e.target.matches('.edit')) {
      startEdit(item, id);
    }
  });

  // CRUD functions
  function addTodo(title) {
    const todo = {
      id: cryptoRandomId(),
      title,
      completed: false,
      createdAt: Date.now()
    };
    todos.unshift(todo);
    saveTodos();
    render();
  }

  function toggleComplete(id) {
    todos = todos.map(t => t.id === id ? { ...t, completed: !t.completed } : t);
    saveTodos();
    render();
  }

  function deleteTodo(id) {
    todos = todos.filter(t => t.id !== id);
    saveTodos();
    render();
  }

  function updateTitle(id, newTitle) {
    todos = todos.map(t => t.id === id ? { ...t, title: newTitle } : t);
    saveTodos();
    render();
  }

  // Inline edit
  function startEdit(itemEl, id) {
    const titleEl = itemEl.querySelector('.todo-title');
    const current = titleEl.textContent;
    const inputEl = document.createElement('input');
    inputEl.className = 'edit-input';
    inputEl.value = current;
    titleEl.replaceWith(inputEl);
    inputEl.focus();
    inputEl.setSelectionRange(current.length, current.length);

    const finish = (commit) => {
      const nextTitle = inputEl.value.trim();
      const span = document.createElement('span');
      span.className = 'todo-title';
      span.textContent = commit && nextTitle ? nextTitle : current;
      inputEl.replaceWith(span);
      if (commit && nextTitle) updateTitle(id, nextTitle);
    };

    inputEl.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') finish(true);
      if (e.key === 'Escape') finish(false);
    });
    inputEl.addEventListener('blur', () => finish(true));
  }

  // Render
  function render() {
    const filtered = applyFilter(todos, currentFilter);
    list.innerHTML = '';
    filtered.forEach(t => {
      const li = document.createElement('li');
      li.className = 'todo-item';
      li.dataset.id = t.id;

      const checkboxBtn = document.createElement('button');
      checkboxBtn.className = 'icon-btn complete';
      checkboxBtn.textContent = t.completed ? '✓' : '○';
      checkboxBtn.setAttribute('aria-label', t.completed ? 'Mark as active' : 'Mark as completed');

      const title = document.createElement('span');
      title.className = 'todo-title' + (t.completed ? ' completed' : '');
      title.textContent = t.title;

      const editBtn = document.createElement('button');
      editBtn.className = 'icon-btn edit';
      editBtn.textContent = 'Edit';

      const deleteBtn = document.createElement('button');
      deleteBtn.className = 'icon-btn delete';
      deleteBtn.textContent = 'Delete';

      li.append(checkboxBtn, title, editBtn, deleteBtn);
      list.appendChild(li);
    });

    // Count
    const activeCount = todos.filter(t => !t.completed).length;
    const total = todos.length;
    countEl.textContent = `${activeCount} active / ${total} total`;
  }

  // Helpers
  function applyFilter(items, filter) {
    if (filter === 'active') return items.filter(t => !t.completed);
    if (filter === 'completed') return items.filter(t => t.completed);
    return items;
  }

  function saveTodos() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
  }

  function loadTodos() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  function cryptoRandomId() {
    // Fallback for older browsers
    if (window.crypto && crypto.getRandomValues) {
      const arr = new Uint32Array(4);
      crypto.getRandomValues(arr);
      return Array.from(arr).map(n => n.toString(16)).join('');
    }
    return Math.random().toString(16).slice(2) + Date.now().toString(16);
  }
})();
