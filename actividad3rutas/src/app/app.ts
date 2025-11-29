import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  template: `
    <header class="app-header">
      <h1>📦 Actividad 3: Lazy Loading de Módulos</h1>
    </header>
    <router-outlet></router-outlet>
  `,
  styles: [`
    .app-header {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      padding: 1.5rem;
      text-align: center;
      box-shadow: 0 4px 15px rgba(0,0,0,0.2);
    }

    .app-header h1 {
      margin: 0;
      font-size: 1.5rem;
    }
  `]
})
export class App {}
