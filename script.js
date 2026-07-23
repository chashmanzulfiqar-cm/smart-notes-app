document.addEventListener("DOMContentLoaded", loadNotes);

function addNote() {
    let title = document.getElementById("noteTitle").value;
    let text = document.getElementById("noteText").value;

    if (!title || !text) {
        alert("Please fill in both fields!");
        return;
    }

    let notes = JSON.parse(localStorage.getItem("notes")) || [];
    notes.push({ title, text });
    localStorage.setItem("notes", JSON.stringify(notes));

    document.getElementById("noteTitle").value = "";
    document.getElementById("noteText").value = "";

    loadNotes();
}

function loadNotes() {
    let notesContainer = document.getElementById("notesContainer");
    notesContainer.innerHTML = "";
    let notes = JSON.parse(localStorage.getItem("notes")) || [];

    notes.forEach((note, index) => {
        let card = document.createElement("div");
        card.classList.add("note-card");
        card.innerHTML = `
            <h3>${note.title}</h3>
            <p>${note.text}</p>
            <button class="delete-btn" onclick="deleteNote(${index})">Delete</button>
        `;
        notesContainer.appendChild(card);
    });
}

function deleteNote(index) {
    let notes = JSON.parse(localStorage.getItem("notes")) || [];
    notes.splice(index, 1);
    localStorage.setItem("notes", JSON.stringify(notes));
    loadNotes();
}