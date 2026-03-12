import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

// This is the shape of data the parent will send down
export interface User {
    name: string;
    role: string;
    avatar: string;
    isOnline: boolean;
}

@Component({
    standalone: true,
    selector: 'app-user-card',
    templateUrl: './user-card.html',
    styleUrl: './user-card.css',
    imports: [CommonModule]
})
export class UserCard {
    // @Input() means: "this value comes FROM the parent"
    @Input() user!: User;

    // @Input() with a default value — parent can override it
    @Input() cardColor: string = '#ffffff';

    // @Output() means: "this event goes UP to the parent"
    // EventEmitter<User> — we send the selected User object back up
    @Output() cardSelected = new EventEmitter<User>();

    onSelect() {
        // Child fires the event — parent listens with (cardSelected)="..."
        this.cardSelected.emit(this.user);
    }
}
