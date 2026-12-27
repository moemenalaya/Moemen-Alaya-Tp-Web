// Récupération des éléments HTML
const taskInput = document.getElementById("taskInput");
const addButton = document.getElementById("addButton");
const taskList = document.getElementById("taskList");
const remaining = document.getElementById("remaining");

// Récupération des tâches sauvegardées
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// Afficher les tâches
function displayTasks() {
    taskList.innerHTML = "";

    tasks.forEach((task, index) => {
        const li = document.createElement("li");

        // Texte de la tâche
        const span = document.createElement("span");
        span.textContent = task.name;

        if (task.completed) {
            span.classList.add("completed");
        }

        // Terminer une tâche
        span.addEventListener("click", function() {
            tasks[index].completed = !tasks[index].completed;
            saveTasks();
        });

        // Bouton supprimer
        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Supprimer";

        deleteButton.addEventListener("click", function() {
            tasks.splice(index, 1);
            saveTasks();
        });

        li.appendChild(span);
        li.appendChild(document.createTextNode(" "));
        li.appendChild(deleteButton);

        taskList.appendChild(li);
    });

    // Calculer les tâches restantes
    const count = tasks.filter(task => !task.completed).length;
    remaining.textContent = count;
}

// Sauvegarder les tâches
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
    displayTasks();
}

// Ajouter une tâche
function addTask() {
    const taskName = taskInput.value.trim();

    if (taskName === "") {
        alert("Veuillez saisir une tâche !");
        return;
    }

    tasks.push({
        name: taskName,
        completed: false
    });

    taskInput.value = "";
    saveTasks();
}

// Événement du bouton Ajouter
addButton.addEventListener("click", addTask);

// Ajouter avec la touche Entrée
taskInput.addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        addTask();
    }
});

// Afficher les tâches au démarrage
displayTasks();