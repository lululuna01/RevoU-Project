const taskInput = document.getElementById("taskInput");
const dateInput = document.getElementById("dateInput");
const addBtn = document.getElementById("addBtn");
const deleteAllBtn = document.getElementById("deleteAllBtn");
const taskList = document.getElementById("taskList");

let todos = [];

function renderTasks() {
  taskList.innerHTML = "";
  if (todos.length === 0) {
    taskList.innerHTML = <tr><td colspan="4" class="empty">No task found</td></tr>;
    return;
  }
  todos.forEach((todo, index) => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${todo.task}</td>
      <td>${todo.date}</td>
      <td>${todo.done ? "Completed" : "Pending"}</td>
      <td>
        <button onclick="toggleStatus(${index})">Toggle</button>
        <button onclick="deleteTask(${index})">Delete</button>
      </td>
    `;
    taskList.appendChild(row);
  });
}

function addTask() {
  const task = taskInput.value.trim();
  const date = dateInput.value;
  if (task === "" || date === "") return;
  todos.push({ task, date, done: false });
  taskInput.value = "";
  dateInput.value = "";
  renderTasks();
}

function toggleStatus(index) {
  todos[index].done = !todos[index].done;
  renderTasks();
}

function deleteTask(index) {
  todos.splice(index, 1);
  renderTasks();
}

function deleteAll() {
  todos = [];
  renderTasks();
}

addBtn.addEventListener("click", addTask);
deleteAllBtn.addEventListener("click", deleteAll);

renderTasks();