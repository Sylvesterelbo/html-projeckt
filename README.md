clientside opgaver
lidt om projektet
Her har jeg samlet mine 5 opgaver i clientside. Jeg har brugt HTML, CSS og JavaScript til at lave opgaverne. Jeg har også lavet en forside, så man nemt kan komme ind på de forskellige opgaver.
hvordan man starter projektet
1. Download projektet fra github under Code og Download ZIP, eller brug git clone.
2. Udpak mappen og åben den i Visual Studio Code.
3. Installer Live Server hvis den ikke allerede er installeret.
4. Højreklik på index.html og vælg Open with Live Server.
5. Vælg den opgave du gerne vil se.
Der skal ikke installeres npm pakker eller nogen database. Jeg anbefaler Live Server da localStorage ikke altid virker ens når man åbner filerne direkte i browseren.
opgave 1 - to-do liste
Her har jeg lavet en simpel to-do liste hvor man kan tilføje og slette opgaver. Hvis input feltet er tomt bliver der ikke tilføjet noget. Jeg har brugt event listeners og DOM manipulation til at oprette og fjerne elementer fra listen.
opgave 2 - kontakt tabel
I denne opgave kan man skrive et navn og en mail som bliver tilføjet til en tabel. Man kan også slette de enkelte rækker igen. Jeg bruger event.preventDefault() så siden ikke genindlæser når man trykker på tilføj.
opgave 3 - CRUD
Her har jeg arbejdet videre med kontakt tabellen, så man nu kan tilføje, se, redigere og slette kontakter. Det er det man kalder CRUD (Create, Read, Update og Delete). Jeg bruger navn og telefonnummer i stedet for mail i denne opgave.
opgave 4 - lokal data lagring
Jeg har tilføjet localStorage så kontakterne ikke forsvinder når man genindlæser siden. Kontakterne ligger i et array som jeg gemmer med JSON.stringify() og henter igen med JSON.parse(). Jeg bruger også en funktion der hedder renderTable() til at opdatere tabellen.
opgave 5 - søge funktion
I den sidste opgave har jeg tilføjet et søgefelt hvor man kan søge efter navn eller nummer. Tabellen opdateres imens man skriver, og det gør ingen forskel om man bruger store eller små bogstaver. Hvis der ikke er nogen resultater står der "Ingen kontakter fundet". Man kan stadig redigere, slette og gemme kontakter som i de tidligere opgaver.
hvad jeg har brugt
- HTML til strukturen på siderne
- CSS til design og layout
- JavaScript til funktionerne og håndtering af brugerens input
- localStorage og JSON til at gemme kontakter
