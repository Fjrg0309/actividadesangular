import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { AuthService } from '../auth/auth.service';

@Component({
  selector: 'app-inicio',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="container">
      <h2>🏠 Inicio</h2>
      
      <div class="auth-status">
        @if (authService.isAuthenticated()) {
          <div class="status logged-in">
            ✅ Sesión activa: <strong>{{ authService.getUser()()?.nombre }}</strong>
            <button class="btn-logout" (click)="logout()">Cerrar Sesión</button>
          </div>
        } @else {
          <div class="status logged-out">
            ❌ No has iniciado sesión
          </div>
        }
      </div>
      
      <div class="content">
        <p>Bienvenido a la Actividad 4: Route Guards</p>
        
        <div class="info-card">
          <h3>🛡️ ¿Qué son los Route Guards?</h3>
          <p>Los Guards son servicios que controlan el acceso a las rutas. Pueden:</p>
          <ul>
            <li><strong>CanActivate:</strong> Decidir si una ruta puede activarse</li>
            <li><strong>CanMatch:</strong> Decidir si un módulo lazy puede cargarse</li>
            <li><strong>CanDeactivate:</strong> Controlar si se puede salir de una ruta</li>
            <li><strong>Resolve:</strong> Pre-cargar datos antes de activar la ruta</li>
          </ul>
        </div>

        <div class="nav-cards">
          <div class="nav-card public">
            <h4>📖 Rutas Públicas</h4>
            <p>Accesibles sin autenticación</p>
            <a routerLink="/inicio" class="btn">Inicio</a>
            <a routerLink="/login" class="btn">Login</a>
          </div>
          
          <div class="nav-card protected">
            <h4>🔒 Rutas Protegidas</h4>
            <p>Requieren autenticación</p>
            <a routerLink="/admin" class="btn">
              Panel Admin
              @if (!authService.isAuthenticated()) {
                <span class="lock">🔐</span>
              }
            </a>
          </div>
        </div>

        <div class="test-section">
          <h3>🧪 Prueba los Guards:</h3>
          <ol>
            <li>Intenta acceder a <code>/admin</code> sin iniciar sesión</li>
            <li>Observa cómo te redirige a <code>/login</code></li>
            <li>Abre la consola (F12) para ver los mensajes del guard</li>
            <li>Inicia sesión y vuelve a intentar</li>
          </ol>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .container {
      max-width: 800px;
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

    .auth-status {
      margin-bottom: 1.5rem;
    }

    .status {
      padding: 1rem;
      border-radius: 8px;
      text-align: center;
      display: flex;
      justify-content: center;
      align-items: center;
      gap: 1rem;
      flex-wrap: wrap;
    }

    .status.logged-in {
      background: #d4edda;
      color: #155724;
    }

    .status.logged-out {
      background: #f8d7da;
      color: #721c24;
    }

    .btn-logout {
      padding: 0.5rem 1rem;
      background: #dc3545;
      color: white;
      border: none;
      border-radius: 6px;
      cursor: pointer;
      font-weight: 600;
      transition: all 0.3s;
    }

    .btn-logout:hover {
      background: #c82333;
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
      margin-bottom: 2rem;
    }

    .info-card h3 {
      color: #2c3e50;
      margin: 0 0 1rem 0;
    }

    .info-card p {
      color: #555;
      margin-bottom: 0.5rem;
    }

    .info-card ul {
      padding-left: 1.5rem;
      margin: 0;
    }

    .info-card li {
      padding: 0.4rem 0;
      color: #555;
    }

    .nav-cards {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 1.5rem;
      margin-bottom: 2rem;
    }

    .nav-card {
      padding: 1.5rem;
      border-radius: 12px;
      text-align: center;
    }

    .nav-card.public {
      background: linear-gradient(135deg, #e8f5e9, #c8e6c9);
      border: 2px solid #4caf50;
    }

    .nav-card.protected {
      background: linear-gradient(135deg, #fff3e0, #ffe0b2);
      border: 2px solid #ff9800;
    }

    .nav-card h4 {
      margin: 0 0 0.5rem 0;
      color: #2c3e50;
    }

    .nav-card p {
      margin: 0 0 1rem 0;
      color: #666;
      font-size: 0.9rem;
    }

    .nav-card .btn {
      display: inline-block;
      padding: 0.5rem 1rem;
      margin: 0.25rem;
      background: #2c3e50;
      color: white;
      text-decoration: none;
      border-radius: 6px;
      font-weight: 500;
      transition: all 0.3s;
    }

    .nav-card .btn:hover {
      transform: translateY(-2px);
      box-shadow: 0 4px 10px rgba(0,0,0,0.2);
    }

    .lock {
      margin-left: 0.25rem;
    }

    .test-section {
      background: #fff3cd;
      border: 2px solid #ffc107;
      border-radius: 10px;
      padding: 1.5rem;
    }

    .test-section h3 {
      color: #856404;
      margin: 0 0 1rem 0;
    }

    .test-section ol {
      padding-left: 1.5rem;
      margin: 0;
    }

    .test-section li {
      padding: 0.4rem 0;
      color: #856404;
    }

    .test-section code {
      background: rgba(0,0,0,0.1);
      padding: 0.2rem 0.5rem;
      border-radius: 4px;
    }
  `]
})
export class InicioComponent {
  authService = inject(AuthService);
  
  logout() {
    this.authService.logout();
  }
}
