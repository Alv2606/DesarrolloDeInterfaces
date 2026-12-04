import { Note } from "./classes/Note.js";
const createNote = (title) => {
    const id = Date.now().toString(36) + Math.random().toString(36).slice(2);
    return new Note(id, title);
};
const note1 = createNote("Ir a por el pan.");
const note2 = createNote("Contraseña wifi: 123456");
const notes = [];
notes.push(note1);
notes.push(note2);
const createNoteCards = (notes) => {
    const noteList = document.querySelector(".note-list");
    notes.forEach((note) => {
        const li = document.createElement("li");
        const input = document.createElement("input");
        const checkbox = document.createElement("input");
        input.classList.add("title");
        input.value = note.getTitle();
        checkbox.type = "checkbox";
        checkbox.checked = note.getCompleted();
        li.classList.add("note-card");
        li.append(input);
        li.append(checkbox);
        noteList.append(li);
    });
};
const btn = document.querySelector(".btn");
btn.addEventListener("click", () => createNoteCards(notes));
//# sourceMappingURL=main.js.map