import { Component } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { CommonModule } from "@angular/common";

interface Task {
    text: string;
    done: boolean;
}

@Component({
    standalone: true,
    selector: 'app-todo',
    templateUrl: './todo.html',
    styleUrl: './todo.css',
    imports: [FormsModule, CommonModule]
})
export class Todo {
    tasks: Task[] = [
        { text: 'Work', done: false },
        { text: 'Eat', done: false },
        { text: 'Sleep', done: false },
    ];
    newTask: string = '';

    addTask() {
        if (this.newTask.trim()) {
            this.tasks.push({ text: this.newTask.trim(), done: false });
            this.newTask = '';
        }
    }

    toggleDone(index: number) {
        this.tasks[index].done = !this.tasks[index].done;
    }

    deleteTask(index: number) {
        this.tasks.splice(index, 1);
    }
}
