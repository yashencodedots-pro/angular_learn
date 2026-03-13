import { Component, inject } from '@angular/core';
import { UserService } from '../services/user.service';

// This component also injects UserService.
// Because providedIn: 'root', Angular gives it the SAME instance
// that UserDashboard uses — no new object is created.
@Component({
    standalone: true,
    selector: 'app-user-stats',
    templateUrl: './user-stats.html',
    styleUrl: './user-stats.css',
})
export class UserStats {

    // inject() is the modern Angular way to ask for a dependency
    // Angular's injector sees the type → looks it up → returns the singleton
    private userService = inject(UserService);

    total  = this.userService.getTotalCount();
    online = this.userService.getOnlineCount();
    offline = this.total - this.online;
}
