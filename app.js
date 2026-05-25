// DOM Elements
const form = document.getElementById("todo-form");
const input = document.getElementById("todo-input");
const todoList = document.getElementById("todo-list");
const filterButtons = document.querySelectorAll(".filter-btn");

// Application State
let todos = JSON.parse(localStorage.getItem("todos")) || [];
let currentFilter = "all";

// Save todos to localStorage
function saveTodos() {
  localStorage.setItem("todos", JSON.stringify(todos));
}

// Render Todos
function renderTodos() {
  todoList.innerHTML = "";

  let filteredTodos = todos;

  if (currentFilter === "active") {
    filteredTodos = todos.filter(todo => !todo.completed);
  }

  if (currentFilter === "completed") {
    filteredTodos = todos.filter(todo => todo.completed);
  }

  filteredTodos.forEach(todo => {
    const li = document.createElement("li");
    li.className = `todo-item ${todo.completed ? "completed" : ""}`;
    li.dataset.id = todo.id;

    li.innerHTML = `
      <span>${todo.text}</span>

      <div class="actions">
        <input type="checkbox" class="toggle" ${todo.completed ? "checked" : ""} />
        <button class="edit-btn">Edit</button>
        <button class="delete-btn">Delete</button>
      </div>
    `;

    todoList.appendChild(li);
  });
}

// Add Todo
function addTodo(text) {
  const newTodo = {
    id: Date.now(),
    text,
    completed: false
  };

  todos.push(newTodo);

  saveTodos();
  renderTodos();
}

// Delete Todo
function deleteTodo(id) {
  todos = todos.filter(todo => todo.id !== id);

  saveTodos();
  renderTodos();
}

// Toggle Complete
function toggleTodo(id) {
  todos = todos.map(todo => {
    if (todo.id === id) {
      return {
        ...todo,
        completed: !todo.completed
      };
    }

    return todo;
  });

  saveTodos();
  renderTodos();
}

// Edit Todo
function editTodo(id) {
  const todo = todos.find(todo => todo.id === id);

  const newText = prompt("Edit task:", todo.text);

  if (newText === null || newText.trim() === "") return;

  todo.text = newText.trim();

  saveTodos();
  renderTodos();
}

// Form Submit
form.addEventListener("submit", (e) => {
  e.preventDefault();

  const text = input.value.trim();

  if (!text) return;

  addTodo(text);

  input.value = "";
});

// Delegated Event Handling
todoList.addEventListener("click", (e) => {
  const li = e.target.closest(".todo-item");

  if (!li) return;

  const id = Number(li.dataset.id);

  // Delete
  if (e.target.classList.contains("delete-btn")) {
    deleteTodo(id);
  }

  // Edit
  if (e.target.classList.contains("edit-btn")) {
    editTodo(id);
  }
});

// Checkbox Toggle
todoList.addEventListener("change", (e) => {
  if (e.target.classList.contains("toggle")) {
    const li = e.target.closest(".todo-item");
    const id = Number(li.dataset.id);

    toggleTodo(id);
  }
});

// Filter Buttons
filterButtons.forEach(button => {
  button.addEventListener("click", () => {

    filterButtons.forEach(btn =>
      btn.classList.remove("active")
    );

    button.classList.add("active");

    currentFilter = button.dataset.filter;

    renderTodos();
  });
});

// Initial Render
renderTodos();