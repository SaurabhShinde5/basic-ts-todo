import "./style.css";

type Todo = {
  id: string;
  name: string;
  complete: boolean;
};

const list = document.querySelector<HTMLUListElement>("#list")!;
const form = document.querySelector<HTMLFormElement>("#todo-form")!;
const todoInput = document.querySelector<HTMLInputElement>("#todo-input")!;

let todos: Todo[] = loadTodos();
todos.forEach(renderTodo);

form.addEventListener("submit", (e: SubmitEvent) => {
  e.preventDefault();

  const todoTitle: string = todoInput.value;

  const newTodo: Todo = {
    id: crypto.randomUUID(),
    name: todoTitle,
    complete: false,
  };

  todos.push(newTodo);
  renderTodo(newTodo);
  saveTodos();
  todoInput.value = "";
});

function renderTodo(todo: Todo) {
  const listItem = document.createElement("li");
  listItem.classList.add("list-item");

  const label = document.createElement("label");
  label.classList.add("list-item-label");

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.classList.add("label-input");
  checkbox.checked = todo.complete;
  checkbox.addEventListener("change", () => {
    todo.complete = checkbox.checked;
    saveTodos();
  });

  const span = document.createElement("span");
  span.classList.add("label-text");
  span.innerText = todo.name;

  const deleteButton = document.createElement("button");
  deleteButton.innerText = "Delete";
  deleteButton.classList.add("delete-btn");
  deleteButton.addEventListener("click", () => {
    listItem.remove();
    todos = todos.filter((item) => item.id !== todo.id);
    saveTodos();
  });

  label.append(checkbox, span);
  listItem.append(label, deleteButton);

  list.append(listItem);
}

function saveTodos(): void {
  localStorage.setItem("todos", JSON.stringify(todos));
}

function loadTodos() {
  const value = localStorage.getItem("todos");

  if (value === null) return [];
  return JSON.parse(value) as Todo[];
}
