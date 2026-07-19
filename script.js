const display = document.querySelector(".display");
const add_btn = document.querySelector(".btn");
const ul_list = document.querySelector(".ul_list");
const num = document.getElementById("num");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function updateCounter() {
    num.textContent = tasks.length;
}

function createTaskElement(task, index) {

    let li_task = document.createElement("li");

    if (task.checked) {
        li_task.classList.add("checked");
    }

    let span_text = document.createElement("span");
    span_text.textContent = task.text;

    let span_check = document.createElement("span");
    let i_check = document.createElement("i");
    i_check.classList.add("fa-solid", "fa-circle-check");
    span_check.appendChild(i_check);

    let span_trash = document.createElement("span");
    let i_trash = document.createElement("i");
    i_trash.classList.add("fa-solid", "fa-trash");
    span_trash.appendChild(i_trash);

    let text_note = document.createElement("p");
    text_note.textContent = "Note";
    text_note.classList.add("text_notes");

    let input_note = document.createElement("input");
    input_note.classList.add("notes");
    input_note.value = task.note;

    input_note.addEventListener("input", () => {
        tasks[index].note = input_note.value;
        saveTasks();
    });

    span_check.addEventListener("click", () => {
        li_task.classList.toggle("checked");
        tasks[index].checked = !tasks[index].checked;
        saveTasks();
    });

    span_trash.addEventListener("click", () => {
        tasks.splice(index, 1);
        saveTasks();
        renderTasks();
    });

    li_task.appendChild(span_text);
    li_task.appendChild(span_check);
    li_task.appendChild(span_trash);
    li_task.appendChild(text_note);
    li_task.appendChild(input_note);

    return li_task;
}

function renderTasks() {

    ul_list.innerHTML = "";

    tasks.forEach((task, index) => {
        ul_list.appendChild(createTaskElement(task, index));
    });

    updateCounter();
}
function add_task() {

    const value = display.value.trim();

    if (value === "") {
        alert("Please, write in the input");
        return;
    }

    const task = {
        text: value,
        checked: false,
        note: ""
    };

    tasks.push(task);

    saveTasks();

    renderTasks();

    display.value = "";

    display.focus();

}

add_btn.addEventListener("click", add_task);

display.addEventListener("keydown", (e) => {

    if (e.key === "Enter") {

        add_task();

    }

});

renderTasks();