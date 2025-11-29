import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  template: `
    <header>
      <h1>🚀 Actividad 1: Rutas Básicas en Angular</h1>
    </header>
    <router-outlet></router-outlet>
  `,
  styles: [`
    :host {
      display: block;
      min-height: 100vh;
      background: linear-gradient(135deg, #74ebd5 0%, #ACB6E5 100%);
    }

    header {
      text-align: center;
      padding: 2rem;
    }

    header h1 {
      color: #2c3e50;
      font-size: 1.8rem;
      margin: 0;
      text-shadow: 1px 1px 2px rgba(255,255,255,0.5);
    }
  `]
})
export class App {}
