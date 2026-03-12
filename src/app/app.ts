import { Component } from '@angular/core';
import { Profile } from './profile/profile';
import { Todo } from './todoList/todo';
import { UserDashboard } from './userDashboard/user-dashboard';

@Component({
  selector: 'app-root',
  imports: [Profile, Todo, UserDashboard],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {}
