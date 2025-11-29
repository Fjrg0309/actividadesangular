import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { CommonModule } from '@angular/common';

interface Usuario {
  id: number;
  nombre: string;
  email: string;
  rol: string;
  estado: 'activo' | 'inactivo';
}

@Component({
  selector: 'app-admin-usuarios',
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
        <div class="page-header">
          <h1>👥 Gestión de Usuarios</h1>
          <button class="btn-nuevo">+ Nuevo Usuario</button>
        </div>
        
        <div class="table-container">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Nombre</th>
                <th>Email</th>
                <th>Rol</th>
                <th>Estado</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              <tr *ngFor="let usuario of usuarios">
                <td>#{{ usuario.id }}</td>
                <td>{{ usuario.nombre }}</td>
                <td>{{ usuario.email }}</td>
                <td><span class="rol-badge" [class]="usuario.rol.toLowerCase()">{{ usuario.rol }}</span></td>
                <td>
                  <span class="estado-badge" [class]="usuario.estado">
                    {{ usuario.estado === 'activo' ? '✅' : '❌' }} {{ usuario.estado }}
                  </span>
                </td>
                <td>
                  <button class="btn-action">✏️</button>
                  <button class="btn-action delete">🗑️</button>
                </td>
              </tr>
            </tbody>
          </table>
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

    .page-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 2rem;
    }

    .page-header h1 {
      margin: 0;
      color: #2c3e50;
    }

    .btn-nuevo {
      padding: 0.75rem 1.5rem;
      background: linear-gradient(135deg, #27ae60, #2ecc71);
      color: white;
      border: none;
      border-radius: 8px;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.3s;
    }

    .btn-nuevo:hover {
      transform: translateY(-2px);
      box-shadow: 0 4px 15px rgba(39, 174, 96, 0.4);
    }

    .table-container {
      background: white;
      border-radius: 12px;
      overflow: hidden;
      box-shadow: 0 4px 15px rgba(0,0,0,0.05);
    }

    table {
      width: 100%;
      border-collapse: collapse;
    }

    th {
      background: #2c3e50;
      color: white;
      padding: 1rem;
      text-align: left;
      font-weight: 600;
    }

    td {
      padding: 1rem;
      border-bottom: 1px solid #ecf0f1;
    }

    tr:hover {
      background: #f8f9fa;
    }

    .rol-badge {
      padding: 0.3rem 0.8rem;
      border-radius: 20px;
      font-size: 0.8rem;
      font-weight: 600;
      text-transform: uppercase;
    }

    .rol-badge.admin { background: #e74c3c; color: white; }
    .rol-badge.editor { background: #f39c12; color: white; }
    .rol-badge.usuario { background: #3498db; color: white; }

    .estado-badge {
      text-transform: capitalize;
    }

    .estado-badge.activo { color: #27ae60; }
    .estado-badge.inactivo { color: #e74c3c; }

    .btn-action {
      padding: 0.5rem;
      background: #ecf0f1;
      border: none;
      border-radius: 6px;
      cursor: pointer;
      margin-right: 0.5rem;
      transition: all 0.3s;
    }

    .btn-action:hover {
      background: #3498db;
    }

    .btn-action.delete:hover {
      background: #e74c3c;
    }
  `]
})
export class AdminUsuariosComponent {
  usuarios: Usuario[] = [
    { id: 1, nombre: 'Ana García', email: 'ana@email.com', rol: 'Admin', estado: 'activo' },
    { id: 2, nombre: 'Carlos López', email: 'carlos@email.com', rol: 'Editor', estado: 'activo' },
    { id: 3, nombre: 'María Rodríguez', email: 'maria@email.com', rol: 'Usuario', estado: 'inactivo' },
    { id: 4, nombre: 'Pedro Martínez', email: 'pedro@email.com', rol: 'Editor', estado: 'activo' },
    { id: 5, nombre: 'Laura Sánchez', email: 'laura@email.com', rol: 'Usuario', estado: 'activo' }
  ];
}
