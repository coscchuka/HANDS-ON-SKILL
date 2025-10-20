import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class AppComponent {
  message: string = '';

  showMessage() {
    this.message = 'You clicked the button! 🎉';
  }
}
