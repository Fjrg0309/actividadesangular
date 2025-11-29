import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-acerca',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  template: `
    <div class="container">
      <h2>ℹ️ Acerca</h2>
      
      <nav class="menu">
        <a routerLink="/inicio" routerLinkActive="active">Inicio</a>
        <span class="separator">|</span>
        <a routerLink="/acerca" routerLinkActive="active">Acerca</a>
      </nav>
      
      <div class="content">
        <p>Información acerca de esta aplicación.</p>
        
        <div class="info-card">
          <h3>📚 Actividad 1: Rutas Básicas</h3>
          <p>Esta actividad demuestra:</p>
          <ul>
            <li><strong>RouterLink:</strong> Directiva para navegación declarativa</li>
            <li><strong>RouterLinkActive:</strong> Clase CSS para enlace activo</li>
            <li><strong>Routes:</strong> Configuración de rutas en Angular</li>
            <li><strong>RouterOutlet:</strong> Placeholder para componentes enrutados</li>
          </ul>
        </div>

        <div class="tech-stack">
          <span class="badge">Angular 19</span>
          <span class="badge">TypeScript</span>
          <span class="badge">Standalone Components</span>
        </div>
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

    .info-card {
      background: #f0f9ff;
      border: 1px solid #3498db;
      border-radius: 8px;
      padding: 1.5rem;
      margin: 1.5rem 0;
    }

    .info-card h3 {
      color: #2980b9;
      margin-bottom: 1rem;
    }

    .info-card ul {
      padding-left: 1.5rem;
    }

    .info-card li {
      padding: 0.3rem 0;
      color: #555;
    }

    .tech-stack {
      display: flex;
      gap: 0.5rem;
      flex-wrap: wrap;
      justify-content: center;
      margin-top: 1.5rem;
    }

    .badge {
      background: linear-gradient(135deg, #667eea, #764ba2);
      color: white;
      padding: 0.4rem 0.8rem;
      border-radius: 20px;
      font-size: 0.85rem;
      font-weight: 500;
    }
  `]
})
export class AcercaComponent {}
