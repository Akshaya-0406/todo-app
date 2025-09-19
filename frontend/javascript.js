const API_URL = "http://localhost:5000/api/todos";
let allTodos = [];

// Fetch Todos
async function fetchTodos() {
  const res = await fetch(API_URL);
  allTodos = await res.json();
  renderTodos(allTodos);
}

// Add Todo
async function addTodo() {
  const input = document.getElementById("todoInput");
  let title = input.value.trim();
  if (!title) title = "Untitled Task";

  const res = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title })
  });

  const newTodo = await res.json();
  allTodos.push(newTodo);

  input.value = "";
  renderTodos(allTodos);
}

// Toggle Complete
async function toggleComplete(id, completed) {
  await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ completed: !completed })
  });
  fetchTodos();
}

// Delete Todo
async function deleteTodo(id) {
  await fetch(`${API_URL}/${id}`, { method: "DELETE" });
  allTodos = allTodos.filter(t => t._id !== id);
  renderTodos(allTodos);
}

// Edit Todo
async function editTodo(id, oldTitle) {
  const newTitle = prompt("Edit your task:", oldTitle);
  if (newTitle && newTitle.trim() !== "") {
    await fetch(`${API_URL}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: newTitle })
    });
    fetchTodos();
  }
}

// Search Todos
function searchTodos() {
  const query = document.getElementById("searchInput").value.toLowerCase();
  const filtered = allTodos.filter(todo => todo.title.toLowerCase().includes(query));
  renderTodos(filtered);
}

// Render Todos
function renderTodos(todos) {
  const list = document.getElementById("todoList");
  list.innerHTML = "";
  todos.forEach(todo => {
    const li = document.createElement("li");
    if (todo.completed) li.classList.add("completed");

    li.innerHTML = `
      <span onclick="toggleComplete('${todo._id}', ${todo.completed})">${todo.title}</span>
      <div class="actions">
        <button onclick="editTodo('${todo._id}', '${todo.title}')">✏️</button>
        <button onclick="deleteTodo('${todo._id}')">❌</button>
      </div>
    `;
    list.appendChild(li);
  });
}

// Init
fetchTodos();
