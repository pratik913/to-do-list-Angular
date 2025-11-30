import { Component, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, ReactiveFormsModule],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  tempForm = new FormGroup({
    myInput: new FormControl('')
  });

  myArray: string[] = [];
  constructor() {
    
  }

  Onsubmit() {
    this.myArray.push(this.tempForm.get('myInput')?.value || '');
    this.tempForm.get('myInput')?.setValue('');
  }
  protected readonly title = signal('to-do-list');
}
