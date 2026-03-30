document.addEventListener("DOMContentLoaded", loadNotes);

function addNote() {
    const input = document.getElementById("noteInput");
    const noteText = input.value.trim();

    if (noteText === "") {
        alert("Please write something!");
        return;
    }

    let notes = JSON.parse(localStorage.getItem("notes")) || [];

    const noteObj = {
        text: noteText,
        date: new Date().toLocaleString()
    };

    notes.push(noteObj);
    localStorage.setItem("notes", JSON.stringify(notes));

    input.value = "";
    loadNotes();
}

function loadNotes() {
    const container = document.getElementById("notesContainer");
    const emptyMessage = document.getElementById("emptyMessage");

    container.innerHTML = "";

    let notes = JSON.parse(localStorage.getItem("notes")) || [];

    if (notes.length === 0) {
        emptyMessage.style.display = "block";
        return;
    } else {
        emptyMessage.style.display = "none";
    }

    notes.forEach((note, index) => {
        const div = document.createElement("div");
        div.classList.add("note");

        div.innerHTML = `
            <p>${note.text}</p>
            <small>${note.date}</small>
            <button class="edit-btn" onclick="editNote(${index})">Edit</button>
            <button class="delete-btn" onclick="deleteNote(${index})">Delete</button>
        `;

        container.appendChild(div);
    });
}

function deleteNote(index) {
    if (!confirm("Are you sure you want to delete this note?")) return;

    let notes = JSON.parse(localStorage.getItem("notes")) || [];
    notes.splice(index, 1);
    localStorage.setItem("notes", JSON.stringify(notes));

    loadNotes();
}

function editNote(index) {
    let notes = JSON.parse(localStorage.getItem("notes")) || [];

    let newText = prompt("Edit your note:", notes[index].text);

    if (newText !== null && newText.trim() !== "") {
        notes[index].text = newText;
        notes[index].date = new Date().toLocaleString();
        localStorage.setItem("notes", JSON.stringify(notes));
        loadNotes();
    }
}

function searchNotes() {
    const query = document.getElementById("search").value.toLowerCase();
    const notes = document.querySelectorAll(".note");

    notes.forEach(note => {
        const text = note.innerText.toLowerCase();
        note.style.display = text.includes(query) ? "block" : "none";
    });
}