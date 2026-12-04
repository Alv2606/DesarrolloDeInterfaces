import { Note } from "./Note";

export class NoteList {
    static notes: Note[] = [];

    static createNote = (title: string) => {
        const id = Date.now().toString(36) + Math.random().toString(36).slice(2);
        const newNote = new Note(id, title);
        this.notes.unshift(newNote);
        this.createNoteCards();
    }

    static createNoteCards = () => {
        const noteList = document.querySelector(".note-list") as HTMLUListElement;
        
        const formItem = document.querySelector(".form-item") as HTMLLIElement;
        noteList.innerHTML = "";
        noteList.append(formItem);

        this.notes.forEach((note) => {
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
        })
    }

    static updateEvents(){
        const noteCards = document.querySelectorAll(".note-card");
        const noteCardsArray = [...noteCards] as HTMLLIElement[];
        
        noteCardsArray.forEach((noteCards, index) => {
            noteCards.childNodes.forEach((input) => {
                const titleInput = noteCards.childNodes[0] as HTMLInputElement;
                const checkboxInput = noteCards.childNodes[1] as HTMLInputElement;

                input.addEventListener("input", () => {
                    this.notes[index]?.setTitle(titleInput.value);
                    this.notes[index]?.setCompleted(!checkboxInput.checked);
                })
            })
        })
    }
}