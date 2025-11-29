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
        <a routerLink="/admin" routerLinkActive="active">Admin (Lazy)</a>
      </nav>
      
      <div class="content">
        <p>Bienvenido a la Actividad 3: Lazy Loading de Módulos</p>
        
        <div class="info-card">
          <h3>📚 ¿Qué es Lazy Loading?</h3>
          <p>Lazy Loading (carga perezosa) es una técnica de optimización que carga los módulos solo cuando son necesarios, en lugar de cargarlos todos al inicio.</p>
          
          <h4>Beneficios:</h4>
          <ul>
            <li>⚡ Tiempo de carga inicial más rápido</li>
            <li>📦 Bundles más pequeños</li>
            <li>🔄 Carga bajo demanda</li>
            <li>💾 Menor uso de memoria inicial</li>
          </ul>
        </div>

        <div class="demo-box">
          <h4>🔬 Prueba el Lazy Loading:</h4>
          <ol>
            <li>Abre las DevTools del navegador (F12)</li>
            <li>Ve a la pestaña "Network"</li>
            <li>Haz clic en "Admin (Lazy)" arriba</li>
            <li>Observa cómo se carga un nuevo bundle</li>
          </ol>
          
          <a routerLink="/admin" class="btn-admin">
            🔐 Ir al Panel de Administración
          </a>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .container {
      max-width: 700px;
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

    .content > p {
      text-align: center;
      color: #555;
      font-size: 1.1rem;
      margin-bottom: 2rem;
    }

    .info-card {
      background: linear-gradient(135deg, #f5f7fa 0%, #e4e8eb 100%);
      border-radius: 10px;
      padding: 1.5rem;
      margin-bottom: 1.5rem;
    }

    .info-card h3 {
      color: #2c3e50;
      margin: 0 0 1rem 0;
    }

    .info-card h4 {
      color: #34495e;
      margin: 1rem 0 0.5rem 0;
    }

    .info-card p {
      color: #555;
      line-height: 1.6;
    }

    .info-card ul {
      padding-left: 1.5rem;
      margin: 0;
    }

    .info-card li {
      padding: 0.3rem 0;
      color: #555;
    }

    .demo-box {
      background: #fff3cd;
      border: 2px solid #ffc107;
      border-radius: 10px;
      padding: 1.5rem;
      text-align: center;
    }

    .demo-box h4 {
      color: #856404;
      margin: 0 0 1rem 0;
    }

    .demo-box ol {
      text-align: left;
      padding-left: 1.5rem;
      margin-bottom: 1.5rem;
    }

    .demo-box li {
      padding: 0.4rem 0;
      color: #856404;
    }

    .btn-admin {
      display: inline-block;
      padding: 1rem 2rem;
      background: linear-gradient(135deg, #e74c3c, #c0392b);
      color: white;
      text-decoration: none;
      border-radius: 8px;
      font-weight: 600;
      font-size: 1.1rem;
      transition: all 0.3s;
    }

    .btn-admin:hover {
      transform: translateY(-3px);
      box-shadow: 0 5px 20px rgba(231, 76, 60, 0.4);
    }
  `]
})
export class InicioComponent {}
