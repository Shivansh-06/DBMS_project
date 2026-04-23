const API_URL = "http://127.0.0.1:8000";

// Load everything
window.onload = () => {
    getUsers();
    getTasks();
};

// Fetch users
async function getUsers() {
    const res = await fetch(`${API_URL}/users`);
    const users = await res.json();

    const select = document.getElementById("userSelect");
    select.innerHTML = "";

    users.forEach(user => {
        const option = document.createElement("option");
        option.value = user.id;
        option.textContent = user.name;
        select.appendChild(option);
    });
}

// Fetch tasks
async function getTasks() {
    const res = await fetch(`${API_URL}/tasks`);
    const tasks = await res.json();

    const taskList = document.getElementById("taskList");
    taskList.innerHTML = "";

    tasks.forEach(task => {
        const div = document.createElement("div");
        div.className = "task";

        if (task.status === "completed") {
            div.classList.add("completed");
        }

        div.innerHTML = `
            <h3>${task.title}</h3>
            <p>${task.description}</p>
            <p>Status: ${task.status}</p>
            <p>User: ${task.user}</p>

            <button onclick="markDone(${task.id})">✅ Done</button>
            <button onclick="deleteTask(${task.id})">❌ Delete</button>
        `;

        taskList.appendChild(div);
    });
}

// Add task
async function addTask() {
    const title = document.getElementById("title").value;
    const description = document.getElementById("description").value;
    const user_id = document.getElementById("userSelect").value;

    await fetch(`${API_URL}/tasks?title=${title}&description=${description}&user_id=${user_id}`, {
        method: "POST"
    });

    document.getElementById("title").value = "";
    document.getElementById("description").value = "";

    getTasks();
}

// Mark complete
async function markDone(id) {
    await fetch(`${API_URL}/tasks/${id}?status=completed`, {
        method: "PUT"
    });

    getTasks();
}

// Delete task
async function deleteTask(id) {
    await fetch(`${API_URL}/tasks/${id}`, {
        method: "DELETE"
    });

    getTasks();
}