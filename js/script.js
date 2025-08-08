const form = document.getElementById("todo-form");
const todoInput = document.getElementById("todo-input");
const dateInput = document.getElementById("date-input");
const todoList = document.getElementById("todo-list");
const filterInput = document.getElementById("filter-input");
const taskCount = document.getElementById("task-count");

let todos = JSON.parse(localStorage.getItem("todos")) || [];

// Render awal dari localStorage
window.addEventListener("DOMContentLoaded", renderTodos);

// Submit form
form.addEventListener("submit", function (e) {
  e.preventDefault();

  const task = todoInput.value.trim();
  const date = dateInput.value;

  if (task === "" || date === "") {
    alert("Please fill in both task and date!");
    return;
  }

  todos.push({ task, date, done: false });
  saveTodos();
  renderTodos();

  todoInput.value = "";
  dateInput.value = "";
});

// Simpan ke localStorage
function saveTodos() {
  localStorage.setItem("todos", JSON.stringify(todos));
}

// Render semua todos
function renderTodos() {
  todoList.innerHTML = "";
  todos.forEach((todo, index) => {
    const li = document.createElement("li");

    const span = document.createElement("span");
    span.innerHTML = `${todo.task} <span class="date">(${todo.date})</span>`;
    if (todo.done) {
      span.classList.add("done");
    }

    const btnGroup = document.createElement("div");

    const doneBtn = document.createElement("button");
    doneBtn.textContent = "Done";
    doneBtn.onclick = () => {
      todos[index].done = !todos[index].done;
      saveTodos();
      renderTodos();
    };

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.onclick = () => {
      todos.splice(index, 1);
      saveTodos();
      renderTodos();
    };

    btnGroup.appendChild(doneBtn);
    btnGroup.appendChild(deleteBtn);

    li.appendChild(span);
    li.appendChild(btnGroup);
    todoList.appendChild(li);
  });

  updateCount();
}

// Update jumlah tasks
function updateCount() {
  taskCount.textContent = `Total tasks: ${todos.length}`;
}

// Filter
filterInput.addEventListener("input", function () {
  const filter = filterInput.value.toLowerCase();
  const items = todoList.getElementsByTagName("li");

  Array.from(items).forEach(function (item) {
    const text = item.textContent.toLowerCase();
    item.style.display = text.includes(filter) ? "flex" : "none";
  });
});
