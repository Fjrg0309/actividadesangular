import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-inicio',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  template: `
    <div class="container">
      <h2>🏠 Inicio</h2>
      
      <nav class="menu">
        <a routerLink="/inicio" routerLinkActive="active">Inicio</a>
        <span class="separator">|</span>
        <a routerLink="/acerca" routerLinkActive="active">Acerca</a>
      </nav>
      
      <div class="content">
        <p>Bienvenido a la página de inicio.</p>
        <p>Esta es una aplicación SPA (Single Page Application) con navegación mediante Angular Router.</p>
        <ul>
          <li>✅ Navegación sin recargar la página</li>
          <li>✅ URLs amigables</li>
          <li>✅ Historial del navegador funcional</li>
        </ul>
      </div>
    </div>
  `,
  styles: [`
    .container {
      max-width: 600px;
      margin: 2rem auto;
      padding: 2rem;
      background: white;
      border-radius: 12px;
      box-shadow: 0 4px 20px rgba(0,0,0,0.1);
    }

    h2 {
      color: #2c3e50;
      text-align: center;
      margin-bottom: 1.5rem;
    }

    .menu {
      display: flex;
      justify-content: center;
      gap: 1rem;
      padding: 1rem;
      background: #f8f9fa;
      border-radius: 8px;
      margin-bottom: 1.5rem;
    }

    .menu a {
      text-decoration: none;
      color: #3498db;
      font-weight: 600;
      padding: 0.5rem 1rem;
      border-radius: 6px;
      transition: all 0.3s;
    }

    .menu a:hover {
      background: #3498db;
      color: white;
    }

    .menu a.active {
      background: #2980b9;
      color: white;
    }

    .separator {
      color: #ccc;
    }

    .content {
      padding: 1rem;
    }

    .content p {
      color: #555;
      line-height: 1.6;
    }

    .content ul {
      margin-top: 1rem;
      padding-left: 0;
      list-style: none;
    }

    .content li {
      padding: 0.5rem 0;
      color: #27ae60;
    }
  `]
})
export class InicioComponent {}
