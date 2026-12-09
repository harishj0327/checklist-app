
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function addTask() {
    let input = document.getElementById("taskInput");
    let value = input.value.trim();

    if (value === "") {
        alert("Please enter a task!");
        return;
    }

    tasks.push({ text: value, completed: false });
    input.value = "";

    saveTasks();
    displayTasks();
}

function displayTasks() {
    let list = document.getElementById("taskList");
    list.innerHTML = "";

    tasks.forEach((task, index) => {
        let li = document.createElement("li");

        let label = document.createElement("span");
        label.textContent = task.text;
        if (task.completed) label.classList.add("completed");

        let checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = task.completed;
        checkbox.onchange = () => {
            tasks[index].completed = checkbox.checked;
            saveTasks();
            displayTasks();
        };

        let del = document.createElement("button");
        del.textContent = "Delete";
        del.onclick = () => {
            tasks.splice(index, 1);
            saveTasks();
            displayTasks();
        };

        li.append(checkbox, label, del);
        list.appendChild(li);
    });

    let completed = tasks.filter(t => t.completed).length;
    document.getElementById("count").textContent =
        `${completed} Completed / ${tasks.length} Total Tasks`;
}

displayTasks();
