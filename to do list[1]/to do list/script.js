let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let editIndex = -1; 

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function renderTasks() {
    const taskList = document.getElementById("taskList");
    taskList.innerHTML = "";
    tasks.forEach((task, index) => {
        const li = document.createElement("li");
        li.innerHTML = `
            <span>${task}</span>
            <div>
                <button class="edit-btn" onclick="editTask(${index})">Edit</button>
                <button class="delete-btn" onclick="deleteTask(${index})">Delete</button>
            </div>
        `;
        taskList.appendChild(li);
    });
}

function addTask() {
    const input = document.getElementById("taskInput");
    const newTask = input.value.trim();

    if (newTask === "") return;

    if (editIndex === -1) {
      
        tasks.push(newTask);
    } else {
       
        tasks[editIndex] = newTask;
        editIndex = -1;
        document.querySelector("button").innerText = "Add Task";
    }

    saveTasks();
    renderTasks();
    input.value = "";
}

function editTask(index) {
    const input = document.getElementById("taskInput");
    input.value = tasks[index];
    editIndex = index;
    document.querySelector("button").innerText = "Update Task";
}

function deleteTask(index) {
    if (confirm("Are you sure you want to delete this task?")) {
        tasks.splice(index, 1);
        saveTasks();
        renderTasks();
    }
}

renderTasks();
