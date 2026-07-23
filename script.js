const ul = document.getElementById("ul");
const btn = document.getElementById("add");
const inputbox = document.getElementById("input");

let todos = [];

btn.addEventListener("click", addTodo);

function addTodo() {
    const task = inputbox.value.trim();

    if (task === "") return;

    todos.push(task);
    renderTodo();

    inputbox.value = "";
}

function createTodo(item, index) {
    const li = document.createElement("li");
    li.style.listStyle = "none";

    const span = document.createElement("span");
    span.innerText = item;

    const delbutton = document.createElement("button");
    delbutton.innerText = "Delete";

    delbutton.addEventListener("click", () => {
        deleteItem(index);
    });

    li.appendChild(span);
    li.appendChild(delbutton);

    return li;
}

function deleteItem(index) {
    todos.splice(index, 1);
    renderTodo();
}

function renderTodo() {
    ul.innerHTML = "";
    todos.forEach((item, index) => {
        const li = createTodo(item, index);
        ul.appendChild(li);
    });
}