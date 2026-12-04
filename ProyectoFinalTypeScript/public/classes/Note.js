export class Note {
    id;
    title;
    isCompleted;
    constructor(id, title, isCompleted = false) {
        this.id = id;
        this.title = title;
        this.isCompleted = isCompleted;
    }
    getTitle() {
        return this.title;
    }
    setTitle(title) {
        this.title = title;
    }
    getCompleted() {
        return this.isCompleted;
    }
    setCompleted(isCompleted) {
        this.isCompleted = isCompleted;
    }
}
//# sourceMappingURL=Note.js.map