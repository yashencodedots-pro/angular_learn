import { Component } from '@angular/core';
import { Profile } from './profile/profile';
import { Todo } from './todoList/todo';
import { UserDashboard } from './userDashboard/user-dashboard';
import { UserStats } from './userStats/user-stats';

@Component({
  selector: 'app-root',
  imports: [Profile, Todo, UserDashboard, UserStats],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {}
