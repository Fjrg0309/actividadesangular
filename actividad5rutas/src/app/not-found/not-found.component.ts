import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-not-found',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="not-found-container">
      <div class="error-card">
        <div class="error-code">404</div>
        <div class="error-icon">🔍</div>
        <h1>Página no encontrada</h1>
        <p>Lo sentimos, la página que buscas no existe o ha sido movida.</p>
        
        <div class="suggestions">
          <h3>¿Qué puedes hacer?</h3>
          <ul>
            <li>Verificar que la URL esté escrita correctamente</li>
            <li>Volver a la página de inicio</li>
            <li>Probar con otra sección del sitio</li>
          </ul>
        </div>

        <div class="actions">
          <a routerLink="/inicio" class="btn-home">
            🏠 Ir al Inicio
          </a>
          <a routerLink="/productos" class="btn-secondary">
            🛍️ Ver Productos
          </a>
        </div>

        <div class="wildcard-info">
          <h4>📚 Sobre esta página:</h4>
          <p>Esta es una <strong>ruta wildcard (**)</strong> que captura cualquier URL no definida en el sistema de rutas.</p>
          <div class="code-snippet">
            <code>&#123; path: '**', component: NotFoundComponent &#125;</code>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .not-found-container {
      min-height: calc(100vh - 80px);
      display: flex;
      align-items: center;
      justify-content: center;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      padding: 2rem;
    }

    .error-card {
      background: white;
      border-radius: 20px;
      padding: 3rem;
      max-width: 600px;
      width: 100%;
      text-align: center;
      box-shadow: 0 20px 60px rgba(0,0,0,0.3);
    }

    .error-code {
      font-size: 8rem;
      font-weight: 900;
      background: linear-gradient(135deg, #e74c3c, #c0392b);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
      line-height: 1;
      margin-bottom: 0.5rem;
    }

    .error-icon {
      font-size: 4rem;
      margin-bottom: 1rem;
    }

    h1 {
      color: #2c3e50;
      margin: 0 0 0.5rem 0;
      font-size: 1.8rem;
    }

    .error-card > p {
      color: #7f8c8d;
      font-size: 1.1rem;
      margin: 0 0 2rem 0;
    }

    .suggestions {
      background: #f8f9fa;
      border-radius: 12px;
      padding: 1.5rem;
      margin-bottom: 2rem;
      text-align: left;
    }

    .suggestions h3 {
      margin: 0 0 1rem 0;
      color: #2c3e50;
      font-size: 1rem;
    }

    .suggestions ul {
      margin: 0;
      padding-left: 1.5rem;
    }

    .suggestions li {
      color: #555;
      padding: 0.3rem 0;
    }

    .actions {
      display: flex;
      gap: 1rem;
      justify-content: center;
      margin-bottom: 2rem;
    }

    .btn-home {
      padding: 1rem 2rem;
      background: linear-gradient(135deg, #3498db, #2980b9);
      color: white;
      text-decoration: none;
      border-radius: 10px;
      font-weight: 600;
      transition: all 0.3s;
    }

    .btn-home:hover {
      transform: translateY(-3px);
      box-shadow: 0 5px 20px rgba(52, 152, 219, 0.4);
    }

    .btn-secondary {
      padding: 1rem 2rem;
      background: #ecf0f1;
      color: #2c3e50;
      text-decoration: none;
      border-radius: 10px;
      font-weight: 600;
      transition: all 0.3s;
    }

    .btn-secondary:hover {
      background: #bdc3c7;
    }

    .wildcard-info {
      background: #fff3cd;
      border: 2px solid #ffc107;
      border-radius: 12px;
      padding: 1.5rem;
      text-align: left;
    }

    .wildcard-info h4 {
      margin: 0 0 0.5rem 0;
      color: #856404;
    }

    .wildcard-info p {
      color: #856404;
      margin: 0 0 1rem 0;
      font-size: 0.95rem;
    }

    .code-snippet {
      background: #2c3e50;
      padding: 0.75rem 1rem;
      border-radius: 6px;
    }

    .code-snippet code {
      color: #2ecc71;
      font-family: 'Consolas', monospace;
      font-size: 0.9rem;
    }
  `]
})
export class NotFoundComponent {}
