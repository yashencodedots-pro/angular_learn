import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UserCard, User } from '../userCard/user-card';

// PARENT COMPONENT
// - Owns the data (users array)
// - Passes data DOWN to each child <app-user-card> via [property] binding  ← @Input()
// - Receives events UP from each child via (cardSelected) binding           ← @Output()
@Component({
    standalone: true,
    selector: 'app-user-dashboard',
    templateUrl: './user-dashboard.html',
    styleUrl: './user-dashboard.css',
    imports: [CommonModule, UserCard]
})
export class UserDashboard {

    // Parent owns this data — children just display it
    users: User[] = [
        {
            name: 'Alice',
            role: 'Frontend Dev',
            avatar: 'https://i.pravatar.cc/150?img=47',
            isOnline: true
        },
        {
            name: 'Bob',
            role: 'Backend Dev',
            avatar: 'https://i.pravatar.cc/150?img=12',
            isOnline: false
        },
        {
            name: 'Carol',
            role: 'UI Designer',
            avatar: 'https://i.pravatar.cc/150?img=32',
            isOnline: true
        },
        {
            name: 'Dan',
            role: 'DevOps',
            avatar: 'https://i.pravatar.cc/150?img=15',
            isOnline: false
        }
    ];

    // Parent can also pass different colors per card
    cardColors: string[] = ['#f0f4ff', '#fff8f0', '#f0fff4', '#fdf0ff'];

    // Child → Parent: parent stores whichever user the child emitted
    selectedUser: User | null = null;

    onUserSelected(user: User) {
        // This method is called when a child fires cardSelected.emit(user)
        this.selectedUser = user;
    }
}
