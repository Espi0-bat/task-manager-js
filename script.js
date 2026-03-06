const taskForm = document.getElementById('task-form');
const taskInput = document.getElementById('task-input');
const taskList = document.getElementById('task-list');
const taskCount = document.getElementById('task-count');
const clearDoneButton = document.getElementById('clear-done');
const filterButtons = document.querySelectorAll('.filter');

let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
let currentFilter = 'all';

function saveTasks() {
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

function updateCount() {
  taskCount.textContent = `${tasks.length} ${tasks.length === 1 ? 'tarefa' : 'tarefas'}`;
}

function filteredTasks() {
  if (currentFilter === 'pending') return tasks.filter(task => !task.done);
  if (currentFilter === 'done') return tasks.filter(task => task.done);
  return tasks;
}

function renderTasks() {
  taskList.innerHTML = '';

  const visibleTasks = filteredTasks();

  if (!visibleTasks.length) {
    taskList.innerHTML = '<li class="task-item">Nenhuma tarefa por aqui ainda.</li>';
    updateCount();
    return;
  }

  visibleTasks.forEach(task => {
    const li = document.createElement('li');
    li.className = `task-item ${task.done ? 'done' : ''}`;

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = task.done;
    checkbox.addEventListener('change', () => toggleTask(task.id));

    const text = document.createElement('span');
    text.className = 'task-text';
    text.textContent = task.text;

    const actions = document.createElement('div');
    actions.className = 'actions';

    const completeButton = document.createElement('button');
    completeButton.className = 'small-btn complete';
    completeButton.textContent = task.done ? 'Desfazer' : 'Concluir';
    completeButton.addEventListener('click', () => toggleTask(task.id));

    const deleteButton = document.createElement('button');
    deleteButton.className = 'small-btn delete';
    deleteButton.textContent = 'Excluir';
    deleteButton.addEventListener('click', () => deleteTask(task.id));

    actions.append(completeButton, deleteButton);
    li.append(checkbox, text, actions);
    taskList.appendChild(li);
  });

  updateCount();
}

function addTask(text) {
  tasks.unshift({ id: Date.now(), text, done: false });
  saveTasks();
  renderTasks();
}

function toggleTask(id) {
  tasks = tasks.map(task => task.id === id ? { ...task, done: !task.done } : task);
  saveTasks();
  renderTasks();
}

function deleteTask(id) {
  tasks = tasks.filter(task => task.id !== id);
  saveTasks();
  renderTasks();
}

taskForm.addEventListener('submit', event => {
  event.preventDefault();
  const value = taskInput.value.trim();
  if (!value) return;
  addTask(value);
  taskInput.value = '';
  taskInput.focus();
});

clearDoneButton.addEventListener('click', () => {
  tasks = tasks.filter(task => !task.done);
  saveTasks();
  renderTasks();
});

filterButtons.forEach(button => {
  button.addEventListener('click', () => {
    filterButtons.forEach(btn => btn.classList.remove('active'));
    button.classList.add('active');
    currentFilter = button.dataset.filter;
    renderTasks();
  });
});

renderTasks();
