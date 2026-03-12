import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-profile',
  imports: [FormsModule],
  templateUrl: './profile.html',
  styleUrl: './profile.css'
})
export class Profile {
  name: string = '';
  imageUrl: string = '';
  likes: number = 0;

  increaseLikes() {
    this.likes++;
  }
}
