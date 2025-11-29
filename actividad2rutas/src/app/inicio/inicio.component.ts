import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-inicio',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="container">
      <h2>🏠 Inicio</h2>
      
      <div class="content">
        <p>Bienvenido a la Actividad 2: Parámetros de Ruta y Rutas Hijas</p>
        
        <div class="info-card">
          <h3>📚 Conceptos cubiertos:</h3>
          <ul>
            <li><strong>Parámetros de ruta:</strong> <code>/usuarios/:id</code></li>
            <li><strong>ActivatedRoute:</strong> Para obtener parámetros</li>
            <li><strong>Rutas hijas (children):</strong> Componentes anidados</li>
            <li><strong>RouterOutlet anidado:</strong> Para rutas hijas</li>
          </ul>
        </div>

        <a routerLink="/usuarios" class="btn-usuarios">
          👥 Ver Lista de Usuarios
        </a>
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

    .content {
      text-align: center;
    }

    .content > p {
      color: #555;
      font-size: 1.1rem;
      margin-bottom: 2rem;
    }

    .info-card {
      background: #f8f9fa;
      border-left: 4px solid #3498db;
      padding: 1.5rem;
      text-align: left;
      margin-bottom: 2rem;
      border-radius: 0 8px 8px 0;
    }

    .info-card h3 {
      color: #2c3e50;
      margin: 0 0 1rem 0;
    }

    .info-card ul {
      padding-left: 1.5rem;
      margin: 0;
    }

    .info-card li {
      padding: 0.4rem 0;
      color: #555;
    }

    .info-card code {
      background: #e8e8e8;
      padding: 0.2rem 0.5rem;
      border-radius: 4px;
      font-size: 0.9rem;
    }

    .btn-usuarios {
      display: inline-block;
      padding: 1rem 2rem;
      background: linear-gradient(135deg, #667eea, #764ba2);
      color: white;
      text-decoration: none;
      border-radius: 8px;
      font-weight: 600;
      font-size: 1.1rem;
      transition: all 0.3s;
    }

    .btn-usuarios:hover {
      transform: translateY(-3px);
      box-shadow: 0 5px 20px rgba(102, 126, 234, 0.4);
    }
  `]
})
export class InicioComponent {}
