
window.addEventListener("DOMContentLoaded", function() {

    // Variabler til inputfelter, formular og tabel
    let nameInput = document.getElementById("nameInput");
    let nummerInput = document.getElementById("nummerInput");
    let userForm = document.getElementById("userForm");
    let tableBody = document.getElementById("tableBody");
    let submitButton = userForm.querySelector("button[type='submit']");

    // Array til alle kontakter
    let contacts = [];

    // Holder styr på hvilken kontakt vi redigerer
    let editingIndex = null;


    // Hent gemte kontakter fra localStorage
    let savedContacts = localStorage.getItem("contacts");

    if (savedContacts !== null) {
        try {
            contacts = JSON.parse(savedContacts);
        } catch (error) {
            contacts = [];
        }
    }


    // Gem kontakter i localStorage
    function saveContacts() {
        localStorage.setItem("contacts", JSON.stringify(contacts));
    }


    // Byg tabellen op ud fra arrayet
    function renderTable() {

        // Tøm tabellen
        tableBody.innerHTML = "";

        // Gennemgå alle kontakter i arrayet
        contacts.forEach(function(contact, index) {

            // Opret en ny tabelrække
            let tr = document.createElement("tr");

            // Opret celler til navn og nummer
            let nameTd = document.createElement("td");
            let nummerTd = document.createElement("td");

            nameTd.textContent = contact.name;
            nummerTd.textContent = contact.nummer;

            // Opret Rediger-knap
            let editButton = document.createElement("button");
            editButton.textContent = "Rediger";
            editButton.type = "button";

            editButton.addEventListener("click", function() {

                // Hent kontaktens oplysninger ind i inputfelterne
                nameInput.value = contact.name;
                nummerInput.value = contact.nummer;

                // Gem hvilken kontakt vi redigerer
                editingIndex = index;

                submitButton.textContent = "Gem ændringer";
            });


            // Opret Slet-knap
            let deleteButton = document.createElement("button");
            deleteButton.textContent = "Slet";
            deleteButton.type = "button";

            deleteButton.addEventListener("click", function() {

                // Fjern kontakten fra arrayet
                contacts.splice(index, 1);

                // Gem ændringerne
                saveContacts();

                // Tegn tabellen igen
                renderTable();

                // Afslut redigering hvis den slettede kontakt var valgt
                if (editingIndex === index) {
                    editingIndex = null;
                    nameInput.value = "";
                    nummerInput.value = "";
                    submitButton.textContent = "Tilføj";
                }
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

        });
    }


    // Tilføj eller rediger en kontakt
    userForm.addEventListener("submit", function(event) {

        // Forhindrer siden i at genindlæse
        event.preventDefault();

        let name = nameInput.value;
        let nummer = nummerInput.value;

        // Tjek om felterne ikke er tomme
        if (name.trim() !== "" && nummer.trim() !== "") {

            // Hvis vi redigerer en kontakt
            if (editingIndex !== null) {

                contacts[editingIndex].name = name;
                contacts[editingIndex].nummer = nummer;

                editingIndex = null;

            } else {

                // Tilføj en ny kontakt til arrayet
                contacts.push({
                    name: name,
                    nummer: nummer
                });

            }

            // Gem arrayet i localStorage
            saveContacts();

            // Opdater tabellen
            renderTable();

            // Ryd inputfelterne
            nameInput.value = "";
            nummerInput.value = "";

            // Skift knappen tilbage til Tilføj
            submitButton.textContent = "Tilføj";
        }

    });


    // Vis gemte kontakter, når siden åbnes
    renderTable();

});
