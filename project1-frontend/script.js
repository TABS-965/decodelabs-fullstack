// Store tasks in an array
let tasks = [];

// Toggle mobile menu open/close
function toggleMenu() {
  const nav = document.getElementById('mobileNav');
  nav.classList.toggle('open');
}

// Add a new task
function addTask() {
  const input = document.getElementById('taskInput');
  const category = document.getElementById('taskCategory');
  const errorMsg = document.getElementById('errorMsg');

  const title = input.value.trim();

  // Validation - don't allow empty tasks
  if (!title) {
    errorMsg.style.display = 'block';
    return;
  }

  errorMsg.style.display = 'none';

  // Create task object
  const task = {
    id: Date.now(),
    title: title,
    category: category.value,
    completed: false
  };

  tasks.push(task);
  input.value = '';
  renderTasks();
}

// Display all tasks on screen
function renderTasks() {
  const grid = document.getElementById('taskGrid');
  const count = document.getElementById('taskCount');

  count.textContent = `(${tasks.length})`;

  if (tasks.length === 0) {
    grid.innerHTML = '<p class="empty-msg">No tasks yet. Add one above! 👆</p>';
    return;
  }

  grid.innerHTML = tasks.map(task => `
    <div class="task-card ${task.completed ? 'completed' : ''}">
      <h3>${task.title}</h3>
      <span class="badge ${task.category}">${task.category}</span>
      <button class="done-btn" onclick="toggleDone(${task.id})">
        ${task.completed ? '↩️ Undo' : '✅ Mark Done'}
      </button>
      <button class="delete-btn" onclick="deleteTask(${task.id})">
        🗑️ Delete
      </button>
    </div>
  `).join('');
}

// Mark a task as done or undo it
function toggleDone(id) {
  tasks = tasks.map(t =>
    t.id === id ? { ...t, completed: !t.completed } : t
  );
  renderTasks();
}

// Delete a task
function deleteTask(id) {
  tasks = tasks.filter(t => t.id !== id);
  renderTasks();
}

// Allow pressing Enter to add task
document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('taskInput').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') addTask();
  });
});