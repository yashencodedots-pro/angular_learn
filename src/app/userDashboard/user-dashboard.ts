import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UserCard, User } from '../userCard/user-card';
import { UserService } from '../services/user.service';

// PARENT COMPONENT
// - Gets data from UserService via Dependency Injection (no hardcoded array!)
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

    // inject(UserService) → Angular's injector finds the singleton and returns it
    // This is Dependency Injection: we declare WHAT we need, Angular provides it
    private userService = inject(UserService);

    // Data now comes from the service — NOT hardcoded here
    users: User[] = this.userService.getAll();

    // Parent can also pass different colors per card
    cardColors: string[] = ['#f0f4ff', '#fff8f0', '#f0fff4', '#fdf0ff'];

    // Child → Parent: parent stores whichever user the child emitted
    selectedUser: User | null = null;

    onUserSelected(user: User) {
        // This method is called when a child fires cardSelected.emit(user)
        this.selectedUser = user;
    }
}
