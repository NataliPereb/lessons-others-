const todoControl = document.querySelector(".todo-control");
const headerInput = document.querySelector(".header-input");
const todoList = document.querySelector(".todo-list");
const todoCompleted = document.querySelector(".todo-completed");

const toDoData = [];

const render = () => {
    todoList.innerHTML = "";
    todoCompleted.innerHTML = "";
    toDoData.forEach((item) => {
        const li = document.createElement("li");
        li.classList.add("todo-item");
        li.innerHTML =
            '<span class="text-todo">' +
            item.text +
            "</span>" +
            '<div class="todo-buttons">' +
            '<button class="todo-remove"></button>' +
            '<button class="todo-complete"></button>' +
            "</div>";
        if (item.complited) {
            todoList.append(li);
        } else {
            todoCompleted.append(li);
        }

        li.querySelector(".todo-complete").addEventListener("click", () => {
            item.complited = !item.complited;
            saveLS();
            render();
        });

        li.querySelector(".todo-remove").addEventListener("click", () => {
            let index = toDoData.indexOf(item);
            toDoData.splice(index, 1);
            saveLS();
            render();
        });
    });
};

todoControl.addEventListener("submit", (event) => {
    event.preventDefault();

    if (headerInput.value.trim() === "") return;

    const newToDo = {
        text: headerInput.value,
        complited: true,
    };

    toDoData.push(newToDo);
    saveLS();
    headerInput.value = "";
    render();
});

const saveLS = () => {
    localStorage.setItem("todos", JSON.stringify(toDoData));
};

const loadLS = () => {
    const loadTodo = localStorage.getItem("todos");
    if (loadTodo) {
        toDoData.length = 0;
        toDoData.push(...JSON.parse(loadTodo));
    }
};

loadLS();
render();
