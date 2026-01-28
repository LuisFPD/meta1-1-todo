const input = document.getElementById('taskInput');
const button = document.getElementById('addTask');
const list = document.getElementById('taskList');

let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

function renderTasks() {
  list.innerHTML = '';
  tasks.forEach((task, index) => {
    const li = document.createElement('li');
    li.textContent = task;
    li.onclick = () => {
      tasks.splice(index, 1);
      saveTasks();
    };
    list.appendChild(li);
  });
}

function saveTasks() {
  localStorage.setItem('tasks', JSON.stringify(tasks));
  renderTasks();
}

button.addEventListener('click', () => {
  if (input.value.trim() !== '') {
    tasks.push(input.value);
    input.value = '';
    saveTasks();
  }
});

renderTasks();
if ('serviceWorker' in navigator) {
  navigator.serviceWorker
    .register('sw.js')
    .then(() => console.log('Service Worker registrado'))
    .catch(err => console.error('Error SW:', err));
}
