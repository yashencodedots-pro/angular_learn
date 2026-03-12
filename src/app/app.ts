import { Component } from '@angular/core';
import { Profile } from './profile/profile';
import { Todo } from './todoList/todo';

@Component({
  selector: 'app-root',
  imports: [Profile, Todo],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {}
