const api = "/api/tasks";

async function loadTasks() {
    const response = await fetch(api);
    const tasks = await response.json();

    const list = document.getElementById("taskList");
    list.innerHTML = "";

    tasks.forEach(task => {
        list.innerHTML += `
            <li class="${task.isCompleted ? 'done' : ''}">
                <span>
                    ${task.title} (Prioridade: ${task.priority})
                </span>

                <div class="actions">
                    <button onclick="toggleTask(${task.id}, ${task.isCompleted})">
                        ${task.isCompleted ? 'Desfazer' : 'Concluir'}
                    </button>

                    <button onclick="editTask(${task.id})">
                        Editar
                    </button>

                    <button onclick="deleteTask(${task.id})">
                        Excluir
                    </button>
                </div>
            </li>
        `;
    });
}

async function addTask() {
    const title = document.getElementById("title").value;
    const priority = parseInt(document.getElementById("priority").value);

    if (!title) return;

    await fetch(api, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            title,
            priority,
            isCompleted: false
        })
    });

    document.getElementById("title").value = "";
    loadTasks();
}

async function toggleTask(id, currentStatus) {

    const response = await fetch(`${api}/${id}`);
    const task = await response.json();

    task.isCompleted = !currentStatus;

    await fetch(`${api}/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(task)
    });

    loadTasks();
}

async function editTask(id) {

    const response = await fetch(`${api}/${id}`);
    const task = await response.json();

    const newTitle = prompt("Novo título:", task.title);

    if (newTitle === null || newTitle.trim() === "")
        return;

    const newPriority = prompt("Nova prioridade (1, 2 ou 3):", task.priority);

    if (newPriority === null)
        return;

    task.title = newTitle;
    task.priority = parseInt(newPriority);

    await fetch(`${api}/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(task)
    });

    loadTasks();
}

async function deleteTask(id) {
    await fetch(`${api}/${id}`, {
        method: "DELETE"
    });

    loadTasks();
}

loadTasks();