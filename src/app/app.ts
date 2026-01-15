import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { PipesDemo } from './pipes-demo/pipes-demo'; // <-- 1. Add this import

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, PipesDemo], // <-- 2. Add PipesDemo here
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('mid-project');
}
