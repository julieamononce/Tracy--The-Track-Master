const API_URL = "/api/tasks";

//Loads tasks on page
window.onload = loadTasks;

async function loadTasks(){
    const res = await fetch(API_URL);
    const tasks = await res.json();

    
    const tbody = document.querySelector("#taskTable tbody");
    tbody.innerHTML = "";

    tasks.forEach(task => {
        const tr = document.createElement("tr");

        tr.innerHTML= `
        <td>${task.title}</td>
        <td>${task.category || "general"}</td>
        <td>${task.completed ? "Yes" : "No"}</td>
        <td>
        <button onclick="toggleTask('${task._id}', ${task.completed})">Toggle</button>
        <button onclick="deleteTask('${task._id}')">Delete</button>
        </td>
        `;
        tbody.appendChild(tr);
    });
}

async function addTask() {
    const title = document.getElementById("title").value;
    const category = document.getElementById("category").value;

    if (!title) return alert("Please enter a task title");

    await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type" : "application/json" },
        body: JSON.stringify({title, category})
    });

    document.getElementById("title").value = "";
    document.getElementById("category").value = "";

    loadTasks();
}

document.getElementById("addBtn").addEventListener("click", addTask);


async function toggleTask(id, current) {
    await fetch(`${API_URL}/${id}`, { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify( {completed: !current })});
    loadTasks();
}

async function deleteTask(id) {
    await fetch(`${API_URL}/${id}`, {method: "DELETE" });
    loadTasks();
}