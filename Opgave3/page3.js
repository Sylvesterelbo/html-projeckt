
// Variabler til inputfelter, formular og tabel
let nameInput = document.getElementById("nameInput");
let nummerInput = document.getElementById("nummerInput");
let userForm = document.getElementById("userForm");
let tableBody = document.getElementById("tableBody");

// Holder styr på hvilken person vi er ved at redigere
let editingRow = null;

userForm.addEventListener("submit", function(event) {

    // Forhindrer siden i at genindlæse
    event.preventDefault();

    let name = nameInput.value;
    let nummer = nummerInput.value;

    // Tjek om felterne ikke er tomme
    if (name.trim() !== "" && nummer.trim() !== "") {

        // Hvis vi redigerer en eksisterende person
        if (editingRow !== null) {

            editingRow.children[0].textContent = name;
            editingRow.children[1].textContent = nummer;

            editingRow = null;

        } else {

            // Opret en ny tabelrække
            let tr = document.createElement("tr");

            // Opret navn og nummer
            let nameTd = document.createElement("td");
            let nummerTd = document.createElement("td");

            nameTd.textContent = name;
            nummerTd.textContent = nummer;

            // Opret Slet-knap
            let deleteButton = document.createElement("button");
            deleteButton.textContent = "Slet";

            // Slet den pågældende række
            deleteButton.addEventListener("click", function() {
                tr.remove();

                if (editingRow === tr) {
                    editingRow = null;
                    userForm.querySelector("button[type='submit']").textContent = "Tilføj";
                    nameInput.value = "";
                    nummerInput.value = "";
                }
            });

            // Opret Rediger-knap
            let editButton = document.createElement("button");
            editButton.textContent = "Rediger";

            editButton.addEventListener("click", function() {

                // Hent oplysninger fra rækken
                nameInput.value = nameTd.textContent;
                nummerInput.value = nummerTd.textContent;

                // Gem rækken vi redigerer
                editingRow = tr;

                // Ændr knaptekst
                userForm.querySelector("button[type='submit']").textContent = "Gem ændringer";
            });

            // Opret celle til knapperne
            let actionTd = document.createElement("td");

            actionTd.appendChild(editButton);
            actionTd.appendChild(deleteButton);

            // Tilføj cellerne til rækken
            tr.appendChild(nameTd);
            tr.appendChild(nummerTd);
            tr.appendChild(actionTd);

            // Tilføj rækken til tabellen
            tableBody.appendChild(tr);
        }

        // Ryd inputfelterne
        nameInput.value = "";
        nummerInput.value = "";

        // Skift knappen tilbage til Tilføj
        userForm.querySelector("button[type='submit']").textContent = "Tilføj";
    }

});
