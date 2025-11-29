const todoInput = document.getElementById("todo-input");
const dateInput = document.getElementById("date-input");
const addBtn = document.getElementById("add-btn");
const list = document.getElementById("todo-list");
const filter = document.getElementById("filter");
const deleteAll = document.getElementById("delete-all");

let todos = [];

function render() {
    list.innerHTML = "";

    let filtered = todos;

    if (filter.value === "done") {
        filtered = todos.filter(t => t.done);
    } else if (filter.value === "not") {
        filtered = todos.filter(t => !t.done);
    }

    if (filtered.length === 0) {
        list.innerHTML = `
            <tr class="empty">
                <td colspan="4">No task found</td>
            </tr>`;
        return;
    }

    filtered.forEach((todo, index) => {
        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${todo.text}</td>
            <td>${todo.date}</td>
            <td>
                <span class="status ${todo.done ? "done" : "not"}">
                    ${todo.done ? "Completed" : "Pending"}
                </span>
            </td>
            <td>
                <button class="action-btn" onclick="toggle(${index})">✓</button>
                <button class="action-btn" onclick="removeTask(${index})">✕</button>
            </td>
        `;

        list.appendChild(row);
    });
}

function addTask() {
    if (todoInput.value.trim() === "" || dateInput.value === "") {
        alert("Task dan tanggal harus diisi!");
        return;
    }

    todos.push({
        text: todoInput.value,
        date: dateInput.value,
        done: false,
    });

    todoInput.value = "";
    dateInput.value = "";

    render();
}

function toggle(index) {
    todos[index].done = !todos[index].done;
    render();
}

function removeTask(index) {
    todos.splice(index, 1);
    render();
}

deleteAll.addEventListener("click", () => {
    todos = [];
    render();
});

addBtn.addEventListener("click", addTask);
filter.addEventListener("change", render);

render();