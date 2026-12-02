// Variabler til inputfelt, liste og knap
let taskInput = document.getElementById("TaskInput");
let taskList = document.getElementById("TaskList");
let addTask = document.getElementById("AddTask");

addTask.addEventListener("click", function() {

    let taskText = taskInput.value;

    // Tjek om inputfeltet ikke er tomt og sætter opgaven ind i listen hvis det ikke er tomt
    if (taskText.trim() !== "") {

        let li = document.createElement("li");

        li.textContent = taskText;

        // Opret Slet-knap
        let deleteButton = document.createElement("button");

        deleteButton.textContent = "Slet";

        // Slet opgaven
        deleteButton.addEventListener("click", function() {
            li.remove();
        });

        // Tilføj knappen til opgaven
        li.appendChild(deleteButton);

        // Tilføj opgaven til listen
        taskList.appendChild(li);

        // Ryd inputfeltet
        taskInput.value = "";

    }

});
