import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../auth/auth.service';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="admin-container">
      <aside class="sidebar">
        <div class="sidebar-header">
          <h2>🔐 Admin Panel</h2>
          <div class="user-info">
            <span class="user-avatar">👤</span>
            <span class="user-name">{{ authService.getUser()()?.nombre }}</span>
          </div>
        </div>
        
        <nav class="admin-nav">
          <a routerLink="/admin" class="active">📊 Dashboard</a>
          <a href="#">👥 Usuarios</a>
          <a href="#">📝 Contenido</a>
          <a href="#">⚙️ Configuración</a>
        </nav>
        
        <div class="sidebar-footer">
          <button class="btn-logout" (click)="logout()">
            🚪 Cerrar Sesión
          </button>
          <a routerLink="/inicio" class="btn-volver">
            ← Volver al Inicio
          </a>
        </div>
      </aside>
      
      <main class="main-content">
        <div class="dashboard-header">
          <h1>🎉 ¡Bienvenido al Panel de Administración!</h1>
          <span class="guard-badge">✅ Acceso autorizado por AuthGuard</span>
        </div>
        
        <div class="success-card">
          <div class="success-icon">🛡️</div>
          <h2>¡Has pasado el Route Guard!</h2>
          <p>Si estás viendo este panel, significa que:</p>
          <ul>
            <li>✅ Has iniciado sesión correctamente</li>
            <li>✅ El <strong>AuthGuard</strong> verificó tu autenticación</li>
            <li>✅ El módulo <strong>Admin</strong> se cargó con lazy loading</li>
          </ul>
        </div>

        <div class="code-section">
          <h3>📝 Código del Guard Utilizado:</h3>
          <div class="code-block">
            <pre>
// auth.guard.ts
export const authGuard: CanActivateFn = (route, state) => &#123;
  const authService = inject(AuthService);
  const router = inject(Router);

  if (authService.isLoggedIn()) &#123;
    return true;  // ✅ Permitir acceso
  &#125;

  // ❌ Redirigir a login
  return router.createUrlTree(['/login'], &#123;
    queryParams: &#123; returnUrl: state.url &#125;
  &#125;);
&#125;;</pre>
          </div>
        </div>

        <div class="info-grid">
          <div class="info-card">
            <h4>🔑 CanActivate</h4>
            <p>Verifica si puedes acceder a esta ruta. Si retorna <code>false</code> o una <code>UrlTree</code>, te redirige.</p>
          </div>
          <div class="info-card">
            <h4>📦 CanMatch</h4>
            <p>Similar a CanLoad, previene que el módulo lazy se descargue si no estás autorizado.</p>
          </div>
          <div class="info-card">
            <h4>🔄 returnUrl</h4>
            <p>Guardamos la URL intentada para redirigirte aquí después del login.</p>
          </div>
        </div>
      </main>
    </div>
  `,
  styles: [`
    .admin-container {
      display: grid;
      grid-template-columns: 280px 1fr;
      min-height: calc(100vh - 80px);
    }

    .sidebar {
      background: linear-gradient(180deg, #1a1a2e 0%, #16213e 100%);
      color: white;
      display: flex;
      flex-direction: column;
    }

    .sidebar-header {
      padding: 1.5rem;
      border-bottom: 1px solid rgba(255,255,255,0.1);
    }

    .sidebar-header h2 {
      margin: 0 0 1rem 0;
      font-size: 1.3rem;
    }

    .user-info {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      background: rgba(255,255,255,0.1);
      padding: 0.75rem;
      border-radius: 8px;
    }

    .user-avatar {
      font-size: 1.5rem;
    }

    .user-name {
      font-weight: 500;
    }

    .admin-nav {
      flex: 1;
      padding: 1rem 0;
    }

    .admin-nav a {
      display: block;
      padding: 1rem 1.5rem;
      color: #a0a0a0;
      text-decoration: none;
      transition: all 0.3s;
      border-left: 3px solid transparent;
    }

    .admin-nav a:hover {
      background: rgba(255,255,255,0.05);
      color: white;
    }

    .admin-nav a.active {
      background: rgba(39, 174, 96, 0.2);
      color: #27ae60;
      border-left-color: #27ae60;
    }

    .sidebar-footer {
      padding: 1.5rem;
      border-top: 1px solid rgba(255,255,255,0.1);
      display: flex;
      flex-direction: column;
      gap: 0.75rem;
    }

    .btn-logout {
      padding: 0.75rem;
      background: #e74c3c;
      color: white;
      border: none;
      border-radius: 6px;
      cursor: pointer;
      font-weight: 600;
      transition: all 0.3s;
    }

    .btn-logout:hover {
      background: #c0392b;
    }

    .btn-volver {
      display: block;
      text-align: center;
      padding: 0.75rem;
      background: rgba(255,255,255,0.1);
      color: white;
      text-decoration: none;
      border-radius: 6px;
      transition: all 0.3s;
    }

    .btn-volver:hover {
      background: rgba(255,255,255,0.2);
    }

    .main-content {
      background: #f5f6fa;
      padding: 2rem;
      overflow-y: auto;
    }

    .dashboard-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 2rem;
      flex-wrap: wrap;
      gap: 1rem;
    }

    .dashboard-header h1 {
      margin: 0;
      color: #2c3e50;
      font-size: 1.6rem;
    }

    .guard-badge {
      background: linear-gradient(135deg, #27ae60, #2ecc71);
      color: white;
      padding: 0.5rem 1rem;
      border-radius: 20px;
      font-size: 0.85rem;
      font-weight: 600;
    }

    .success-card {
      background: linear-gradient(135deg, #d4edda, #c3e6cb);
      border: 2px solid #28a745;
      border-radius: 16px;
      padding: 2rem;
      text-align: center;
      margin-bottom: 2rem;
    }

    .success-icon {
      font-size: 4rem;
      margin-bottom: 1rem;
    }

    .success-card h2 {
      color: #155724;
      margin: 0 0 1rem 0;
    }

    .success-card p {
      color: #155724;
      margin-bottom: 1rem;
    }

    .success-card ul {
      list-style: none;
      padding: 0;
      margin: 0;
      display: inline-block;
      text-align: left;
    }

    .success-card li {
      padding: 0.5rem 0;
      color: #155724;
    }

    .code-section {
      background: white;
      border-radius: 12px;
      padding: 1.5rem;
      margin-bottom: 2rem;
      box-shadow: 0 4px 15px rgba(0,0,0,0.05);
    }

    .code-section h3 {
      margin: 0 0 1rem 0;
      color: #2c3e50;
    }

    .code-block {
      background: #2d3748;
      border-radius: 8px;
      padding: 1.5rem;
      overflow-x: auto;
    }

    .code-block pre {
      margin: 0;
      color: #e2e8f0;
      font-family: 'Consolas', 'Monaco', monospace;
      font-size: 0.85rem;
      line-height: 1.6;
    }

    .info-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 1.5rem;
    }

    .info-card {
      background: white;
      border-radius: 12px;
      padding: 1.5rem;
      box-shadow: 0 4px 15px rgba(0,0,0,0.05);
    }

    .info-card h4 {
      color: #2c3e50;
      margin: 0 0 0.75rem 0;
    }

    .info-card p {
      color: #666;
      margin: 0;
      font-size: 0.9rem;
      line-height: 1.5;
    }

    .info-card code {
      background: #ecf0f1;
      padding: 0.15rem 0.4rem;
      border-radius: 4px;
      font-size: 0.85rem;
      color: #e74c3c;
    }
  `]
})
export class AdminDashboardComponent {
  authService = inject(AuthService);
  
  logout() {
    this.authService.logout();
    window.location.href = '/inicio';
  }
}
