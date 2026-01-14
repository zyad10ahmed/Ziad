let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let user = localStorage.getItem("user");

const loginBox = document.getElementById("loginBox");
const appBox = document.getElementById("appBox");
const usernameSpan = document.getElementById("username");
const counter = document.getElementById("counter");

if (user) showApp();

function login() {
    let name = document.getElementById("usernameInput").value.trim();
    if (name !== "") {
        localStorage.setItem("user", name);
        showApp();
    }
}

function showApp() {
    loginBox.classList.add("hidden");
    appBox.classList.remove("hidden");
    usernameSpan.innerText = localStorage.getItem("user");
    displayTasks();
}

function addTask() {
    let input = document.getElementById("taskInput");
    let value = input.value.trim();
    if (value !== "") {
        tasks.push({ text: value, done: false });
        saveTasks();
        input.value = "";
    }
}

function toggleDone(index) {
    tasks[index].done = !tasks[index].done;
    saveTasks();
}

function deleteTask(index) {
    tasks.splice(index, 1);
    saveTasks();
}

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
    displayTasks();
}

function displayTasks() {
    const list = document.getElementById("taskList");
    list.innerHTML = "";

    tasks.forEach((task, index) => {
        let li = document.createElement("li");
        li.className = task.done ? "done" : "";
        li.innerHTML = `
            ${task.text}
            <div class="task-actions">
                <span onclick="toggleDone(${index})">✔</span>
                <span onclick="deleteTask(${index})">❌</span>
            </div>
        `;
        list.appendChild(li);
    });

    counter.innerText = tasks.length;
}

function toggleDark() {
    document.body.classList.toggle("dark");
}