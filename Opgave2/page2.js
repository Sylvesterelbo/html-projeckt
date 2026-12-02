
// Variabler til inputfelter, formular og tabel
let nameInput = document.getElementById("nameInput");
let mailInput = document.getElementById("mailInput");
let userForm = document.getElementById("userForm");
let tableBody = document.getElementById("tableBody");

userForm.addEventListener("submit", function(event) {

    // Forhindrer siden i at genindlæse
    event.preventDefault();

    let name = nameInput.value;
    let mail = mailInput.value;

    // Tjek om felterne ikke er tomme
    if (name.trim() !== "" && mail.trim() !== "") {

        // Opret en ny tabelrække
        let tr = document.createElement("tr");

        // Opret navn og mail
        let nameTd = document.createElement("td");
        let mailTd = document.createElement("td");

        nameTd.textContent = name;
        mailTd.textContent = mail;

        // Opret Slet-knap
        let deleteButton = document.createElement("button");

        deleteButton.textContent = "Slet";

        // Slet den pågældende række
        deleteButton.addEventListener("click", function() {
            tr.remove();
        });

        // Opret celle til Slet-knappen
        let deleteTd = document.createElement("td");

        deleteTd.appendChild(deleteButton);

        // Tilføj cellerne til rækken
        tr.appendChild(nameTd);
        tr.appendChild(mailTd);
        tr.appendChild(deleteTd);

        // Tilføj rækken til tabellen
        tableBody.appendChild(tr);

        // Ryd inputfelterne
        nameInput.value = "";
        mailInput.value = "";

    }

});
