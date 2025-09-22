let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
const list = document.getElementById('list');

function render() {
  list.innerHTML = '';
  tasks.forEach((t,i) => {
    const li = document.createElement('li');
    li.innerHTML = `
      <span class="${t.done?'done':''}">
        ${t.text} (${t.date})
      </span>
      <div>
        <button onclick="toggle(${i})">✓</button>
        <button onclick="editTask(${i})">Edit</button>
        <button onclick="remove(${i})">X</button>
      </div>`;
    list.appendChild(li);
  });
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

function addTask() {
  const text = document.getElementById('task').value.trim();
  const date = document.getElementById('date').value;
  if(!text) return;
  tasks.push({ text, date, done:false });
  document.getElementById('task').value='';
  render();
}

function toggle(i){ tasks[i].done = !tasks[i].done; render(); }
function remove(i){ tasks.splice(i,1); render(); }
function editTask(i){
  const newText = prompt("Edit task", tasks[i].text);
  if(newText) tasks[i].text = newText;
  render();
}

render();