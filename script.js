// ------------------------
// DOM ELEMENTS
// ------------------------
const taskInput = document.getElementById('taskInput');
const addTaskBtn = document.getElementById('addTaskBtn');
const pendingTasksList = document.getElementById('pendingTasks');
const completedTasksList = document.getElementById('completedTasks');
const progressBar = document.getElementById('progress');
const quoteElement = document.getElementById('quote');
const filterButtons = document.querySelectorAll('.filter-btn');

// ------------------------
// DATA STORAGE
// ------------------------
let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

// Quotes Array
const quotes = [
  "The secret of getting ahead is getting started.",
  "You don’t have to be great to start, but you have to start to be great.",
  "The way to get started is to quit talking and begin doing.",
  "Small steps every day lead to big results."
];

// ------------------------
// SAVE TO LOCAL STORAGE
// ------------------------
function saveTasks() {
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

// ------------------------
// RENDER TASKS
// ------------------------
function renderTasks(filter = 'all') {
  pendingTasksList.innerHTML = '';
  completedTasksList.innerHTML = '';

  const filteredTasks = tasks.filter(task => {
    if (filter === 'pending') return !task.completed;
    if (filter === 'completed') return task.completed;
    return true;
  });

  filteredTasks.forEach(task => {
    const li = document.createElement('li');
    li.className = `task-item ${task.completed ? 'completed' : ''}`;
    li.innerHTML = `
      <span class="task-text">${task.text}</span>
      <span class="task-time">${task.createdAt}${task.completed ? ` | Completed: ${task.completedAt}` : ''}</span>
      <div class="task-actions">
        <button class="complete-btn" onclick="toggleComplete('${task.id}')">${task.completed ? 'Undo' : 'Complete'}</button>
        <button class="edit-btn" onclick="editTask('${task.id}')">Edit</button>
        <button class="delete-btn" onclick="deleteTask('${task.id}')">Delete</button>
      </div>
    `;
    task.completed ? completedTasksList.appendChild(li) : pendingTasksList.appendChild(li);
  });

  updateProgressBar();
}

// ------------------------
// ADD TASK
// ------------------------
function addTask() {
  const text = taskInput.value.trim();
  if (!text) return;

  const task = {
    id: Date.now().toString(),
    text,
    completed: false,
    createdAt: new Date().toLocaleString()
  };

  tasks.push(task);
  saveTasks();
  taskInput.value = '';
  renderTasks(getActiveFilter());
}

// ------------------------
// TOGGLE COMPLETE
// ------------------------
function toggleComplete(id) {
  tasks = tasks.map(task => {
    if (task.id === id) {
      task.completed = !task.completed;
      task.completed ? task.completedAt = new Date().toLocaleString() : delete task.completedAt;
    }
    return task;
  });
  saveTasks();
  renderTasks(getActiveFilter());
}

// ------------------------
// EDIT TASK
// ------------------------
function editTask(id) {
  const task = tasks.find(task => task.id === id);
  const newText = prompt('Edit task:', task.text);
  if (newText && newText.trim()) {
    task.text = newText.trim();
    saveTasks();
    renderTasks(getActiveFilter());
  }
}

// ------------------------
// DELETE TASK
// ------------------------
function deleteTask(id) {
  tasks = tasks.filter(task => task.id !== id);
  saveTasks();
  renderTasks(getActiveFilter());
}

// ------------------------
// UPDATE PROGRESS BAR
// ------------------------
function updateProgressBar() {
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(task => task.completed).length;
  const progress = totalTasks ? (completedTasks / totalTasks) * 100 : 0;
  progressBar.style.width = `${progress}%`;
}

// ------------------------
// QUOTE ROTATION
// ------------------------
function updateQuote() {
  const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
  quoteElement.style.opacity = 0;
  setTimeout(() => {
    quoteElement.textContent = randomQuote;
    quoteElement.style.opacity = 1;
  }, 100);
}

// ------------------------
// HELPER: GET ACTIVE FILTER
// ------------------------
function getActiveFilter() {
  const activeBtn = document.querySelector('.filter-btn.active');
  return activeBtn ? activeBtn.dataset.filter : 'all';
}

// ------------------------
// EVENT LISTENERS
// ------------------------
addTaskBtn.addEventListener('click', addTask);
taskInput.addEventListener('keypress', e => e.key === 'Enter' && addTask());

filterButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    filterButtons.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderTasks(btn.dataset.filter);
  });
});

// ------------------------
// INITIALIZE APP
// ------------------------
updateQuote();
setInterval(updateQuote, 10000);
renderTasks();
