
let notes = JSON.parse(localStorage.getItem("notes")) || [];

function saveNotes() {
    localStorage.setItem("notes", JSON.stringify(notes));
}

function displayNotes() {

    let container = document.getElementById("notesContainer");
    container.innerHTML = "";

    notes.forEach((note, index) => {

        let div = document.createElement("div");
        div.className = "note";

        div.innerHTML = `

<p contenteditable="true"
oninput="editNote(${index},this.innerText)">
${note}
</p>

<button class="delete-btn"
onclick="deleteNote(${index})">
Delete
</button>

`;

        container.appendChild(div);

    });

}

function addNote() {

    let input = document.getElementById("noteInput");

    if (input.value.trim() === "") return;

    notes.push(input.value);

    input.value = "";

    saveNotes();
    displayNotes();

}

function deleteNote(index) {

    notes.splice(index, 1);

    saveNotes();
    displayNotes();

}

function editNote(index, text) {

    notes[index] = text;
    saveNotes();

}

displayNotes();