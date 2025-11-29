import { Component } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <header class="app-header">
      <h1>🧭 Actividad 5: Navigation Extras y Redirecciones</h1>
      <nav class="main-nav">
        <a routerLink="/inicio" routerLinkActive="active">🏠 Inicio</a>
        <a routerLink="/productos" routerLinkActive="active">🛍️ Productos</a>
        <a routerLink="/acerca" routerLinkActive="active">ℹ️ Acerca</a>
      </nav>
    </header>
    <router-outlet></router-outlet>
  `,
  styles: [`
    .app-header {
      background: linear-gradient(135deg, #9b59b6 0%, #8e44ad 100%);
      color: white;
      padding: 1rem 2rem;
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-wrap: wrap;
      gap: 1rem;
      box-shadow: 0 4px 15px rgba(0,0,0,0.2);
    }

    .app-header h1 {
      margin: 0;
      font-size: 1.3rem;
    }

    .main-nav {
      display: flex;
      gap: 0.5rem;
    }

    .main-nav a {
      color: rgba(255,255,255,0.8);
      text-decoration: none;
      padding: 0.5rem 1rem;
      border-radius: 6px;
      font-weight: 500;
      transition: all 0.3s;
    }

    .main-nav a:hover {
      background: rgba(255,255,255,0.1);
      color: white;
    }

    .main-nav a.active {
      background: rgba(255,255,255,0.2);
      color: white;
    }
  `]
})
export class App {}
