import { Injectable } from '@angular/core';
import { User } from '../userCard/user-card';

// @Injectable({ providedIn: 'root' })
// → Angular creates ONE instance of this service for the whole app
// → Any component that injects UserService gets the SAME object
@Injectable({ providedIn: 'root' })
export class UserService {

    // Data lives here — NOT inside any component
    private users: User[] = [
        { name: 'Alice', role: 'Frontend Dev',  avatar: 'https://i.pravatar.cc/150?img=47', isOnline: true  },
        { name: 'Bob',   role: 'Backend Dev',   avatar: 'https://i.pravatar.cc/150?img=12', isOnline: false },
        { name: 'Carol', role: 'UI Designer',   avatar: 'https://i.pravatar.cc/150?img=32', isOnline: true  },
        { name: 'Dan',   role: 'DevOps',        avatar: 'https://i.pravatar.cc/150?img=15', isOnline: false },
    ];

    getAll(): User[] {
        return this.users;
    }

    getOnlineCount(): number {
        return this.users.filter(u => u.isOnline).length;
    }

    getTotalCount(): number {
        return this.users.length;
    }
}
