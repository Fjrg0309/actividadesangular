import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-acerca',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="container">
      <h2>ℹ️ Acerca de</h2>
      
      <div class="about-card">
        <h3>Actividad 5: Navigation Extras y Redirecciones</h3>
        <p>Esta actividad demuestra el uso de rutas avanzadas en Angular:</p>
        
        <div class="feature-grid">
          <div class="feature">
            <span class="icon">🔄</span>
            <h4>redirectTo</h4>
            <p>Redirige automáticamente de una ruta a otra</p>
          </div>
          <div class="feature">
            <span class="icon">❓</span>
            <h4>Query Params</h4>
            <p>Parámetros opcionales en la URL</p>
          </div>
          <div class="feature">
            <span class="icon">🚫</span>
            <h4>Wildcard **</h4>
            <p>Captura rutas no definidas (404)</p>
          </div>
          <div class="feature">
            <span class="icon">🧭</span>
            <h4>Router.navigate</h4>
            <p>Navegación programática con extras</p>
          </div>
        </div>
      </div>

      <a routerLink="/inicio" class="btn-back">← Volver al Inicio</a>
    </div>
  `,
  styles: [`
    .container {
      max-width: 800px;
      margin: 0 auto;
      padding: 2rem;
    }

    h2 {
      color: #2c3e50;
      text-align: center;
      margin-bottom: 2rem;
    }

    .about-card {
      background: white;
      border-radius: 16px;
      padding: 2rem;
      box-shadow: 0 4px 20px rgba(0,0,0,0.1);
      margin-bottom: 2rem;
    }

    .about-card h3 {
      color: #2c3e50;
      margin: 0 0 0.5rem 0;
    }

    .about-card > p {
      color: #7f8c8d;
      margin: 0 0 2rem 0;
    }

    .feature-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 1.5rem;
    }

    .feature {
      background: #f8f9fa;
      padding: 1.5rem;
      border-radius: 12px;
      text-align: center;
    }

    .feature .icon {
      font-size: 2.5rem;
      display: block;
      margin-bottom: 0.75rem;
    }

    .feature h4 {
      color: #2c3e50;
      margin: 0 0 0.5rem 0;
    }

    .feature p {
      color: #7f8c8d;
      margin: 0;
      font-size: 0.9rem;
    }

    .btn-back {
      display: inline-block;
      padding: 1rem 2rem;
      background: #3498db;
      color: white;
      text-decoration: none;
      border-radius: 10px;
      font-weight: 600;
      transition: all 0.3s;
    }

    .btn-back:hover {
      background: #2980b9;
      transform: translateY(-2px);
    }
  `]
})
export class AcercaComponent {}
