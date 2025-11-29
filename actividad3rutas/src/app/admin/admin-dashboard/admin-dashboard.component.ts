import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  template: `
    <div class="admin-container">
      <aside class="sidebar">
        <div class="sidebar-header">
          <h2>🔐 Admin Panel</h2>
        </div>
        
        <nav class="admin-nav">
          <a routerLink="/admin" routerLinkActive="active" [routerLinkActiveOptions]="{exact: true}">
            📊 Dashboard
          </a>
          <a routerLink="/admin/usuarios" routerLinkActive="active">
            👥 Usuarios
          </a>
          <a routerLink="/admin/configuracion" routerLinkActive="active">
            ⚙️ Configuración
          </a>
        </nav>
        
        <div class="sidebar-footer">
          <a routerLink="/inicio" class="btn-volver">
            ← Volver al Inicio
          </a>
        </div>
      </aside>
      
      <main class="main-content">
        <div class="dashboard-header">
          <h1>📊 Dashboard de Administración</h1>
          <span class="lazy-badge">✅ Módulo cargado con Lazy Loading</span>
        </div>
        
        <div class="stats-grid">
          <div class="stat-card">
            <div class="stat-icon">👥</div>
            <div class="stat-info">
              <h3>1,234</h3>
              <p>Usuarios Totales</p>
            </div>
          </div>
          
          <div class="stat-card">
            <div class="stat-icon">📝</div>
            <div class="stat-info">
              <h3>456</h3>
              <p>Posts Publicados</p>
            </div>
          </div>
          
          <div class="stat-card">
            <div class="stat-icon">💬</div>
            <div class="stat-info">
              <h3>789</h3>
              <p>Comentarios</p>
            </div>
          </div>
          
          <div class="stat-card">
            <div class="stat-icon">👁️</div>
            <div class="stat-info">
              <h3>12.5K</h3>
              <p>Visitas Hoy</p>
            </div>
          </div>
        </div>

        <div class="info-section">
          <h3>🔬 ¿Cómo funciona el Lazy Loading?</h3>
          <div class="code-block">
            <code>
              // app.routes.ts<br>
              &#123;<br>
              &nbsp;&nbsp;path: 'admin',<br>
              &nbsp;&nbsp;loadChildren: () => import('./admin/admin.routes')<br>
              &nbsp;&nbsp;&nbsp;&nbsp;.then(m => m.ADMIN_ROUTES)<br>
              &#125;
            </code>
          </div>
          <p>Este módulo solo se descarga cuando navegas a <code>/admin</code>. ¡Revisa la pestaña Network en DevTools!</p>
        </div>
      </main>
    </div>
  `,
  styles: [`
    .admin-container {
      display: grid;
      grid-template-columns: 260px 1fr;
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
      margin: 0;
      font-size: 1.3rem;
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
      background: rgba(231, 76, 60, 0.2);
      color: #e74c3c;
      border-left-color: #e74c3c;
    }

    .sidebar-footer {
      padding: 1.5rem;
      border-top: 1px solid rgba(255,255,255,0.1);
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
    }

    .dashboard-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 2rem;
    }

    .dashboard-header h1 {
      margin: 0;
      color: #2c3e50;
      font-size: 1.8rem;
    }

    .lazy-badge {
      background: linear-gradient(135deg, #27ae60, #2ecc71);
      color: white;
      padding: 0.5rem 1rem;
      border-radius: 20px;
      font-size: 0.85rem;
      font-weight: 600;
    }

    .stats-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 1.5rem;
      margin-bottom: 2rem;
    }

    .stat-card {
      background: white;
      border-radius: 12px;
      padding: 1.5rem;
      display: flex;
      align-items: center;
      gap: 1rem;
      box-shadow: 0 4px 15px rgba(0,0,0,0.05);
    }

    .stat-icon {
      font-size: 2.5rem;
      width: 60px;
      height: 60px;
      background: linear-gradient(135deg, #667eea, #764ba2);
      border-radius: 12px;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .stat-info h3 {
      margin: 0;
      font-size: 1.8rem;
      color: #2c3e50;
    }

    .stat-info p {
      margin: 0.25rem 0 0 0;
      color: #7f8c8d;
      font-size: 0.9rem;
    }

    .info-section {
      background: white;
      border-radius: 12px;
      padding: 2rem;
      box-shadow: 0 4px 15px rgba(0,0,0,0.05);
    }

    .info-section h3 {
      margin: 0 0 1rem 0;
      color: #2c3e50;
    }

    .code-block {
      background: #2c3e50;
      color: #ecf0f1;
      padding: 1.5rem;
      border-radius: 8px;
      margin-bottom: 1rem;
      font-family: 'Consolas', monospace;
      font-size: 0.9rem;
      overflow-x: auto;
    }

    .info-section p {
      color: #555;
      margin: 0;
    }

    .info-section code {
      background: #ecf0f1;
      padding: 0.2rem 0.5rem;
      border-radius: 4px;
      color: #e74c3c;
    }
  `]
})
export class AdminDashboardComponent {}
