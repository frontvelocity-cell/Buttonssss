import { Component } from '@angular/core';

@Component({
  selector: 'app-brown-button',
  templateUrl: './brown-button.component.html',
  styleUrls: ['./brown-button.component.css']
})
export class BrownButtonComponent {
  onClick() {
    console.log('Brown button clicked!');
    alert('Button clicked!');
  }
}