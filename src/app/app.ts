import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
// Importing component A and Component B
import {ComponentA} from './component-a/component-a'
import { ComponentB } from './component-b/component-b';
@Component({
  selector: 'app-root',
  imports: [RouterOutlet,ComponentA,ComponentB],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('app-two-components');
}
