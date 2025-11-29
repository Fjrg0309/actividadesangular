import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  template: `
    <header>
      <h1>🚀 Actividad 2: Parámetros de Ruta y Rutas Hijas</h1>
    </header>
    <router-outlet></router-outlet>
  `,
  styles: [`
    :host {
      display: block;
      min-height: 100vh;
      background: #ecf0f1;
    }

    header {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      text-align: center;
      padding: 1.5rem;
      color: white;
    }

    header h1 {
      margin: 0;
      font-size: 1.5rem;
    }
  `]
})
export class App {}
