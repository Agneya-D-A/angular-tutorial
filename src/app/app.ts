import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Home } from './home/home';
import { Header } from './components/header/header';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header],
  template: `
    <!-- <h1>Welcome to {{ title() }}!</h1> -->
    <app-header/>
    <main>
      <router-outlet />
    </main>
  `,
  styles: [
    `
    main{
      padding-inline: 16px;
      padding-block: 8px;
    }
    `
  ],
})

export class App {
  protected readonly title = signal('first-ng-app');
}