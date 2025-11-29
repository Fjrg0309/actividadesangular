import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';

interface Usuario {
  id: number;
  nombre: string;
  email: string;
  rol: string;
}

@Component({
  selector: 'app-usuario',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive, RouterOutlet],
  template: `
    <div class="container">
      <div class="sidebar">
        <h2>👥 Lista de Usuarios</h2>
        
        <nav class="menu-principal">
          <a routerLink="/inicio">← Volver al Inicio</a>
        </nav>
        
        <ul class="usuario-lista">
          <li *ngFor="let usuario of usuarios">
            <a 
              [routerLink]="['/usuarios', usuario.id]"
              routerLinkActive="active"
              class="usuario-link">
              <span class="avatar">{{ usuario.nombre.charAt(0) }}</span>
              <div class="usuario-info">
                <strong>{{ usuario.nombre }}</strong>
                <small>{{ usuario.rol }}</small>
              </div>
            </a>
          </li>
        </ul>
      </div>
      
      <div class="content">
        <router-outlet></router-outlet>
        
        <div *ngIf="!tieneRutaHija" class="placeholder">
          <div class="placeholder-icon">👆</div>
          <p>Selecciona un usuario de la lista para ver sus detalles</p>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .container {
      display: grid;
      grid-template-columns: 300px 1fr;
      min-height: calc(100vh - 100px);
      gap: 0;
    }

    .sidebar {
      background: #2c3e50;
      color: white;
      padding: 1.5rem;
    }

    .sidebar h2 {
      margin: 0 0 1.5rem 0;
      font-size: 1.3rem;
      padding-bottom: 1rem;
      border-bottom: 2px solid #3498db;
    }

    .menu-principal {
      margin-bottom: 1.5rem;
    }

    .menu-principal a {
      color: #3498db;
      text-decoration: none;
      font-size: 0.9rem;
    }

    .menu-principal a:hover {
      color: #5dade2;
    }

    .usuario-lista {
      list-style: none;
      padding: 0;
      margin: 0;
    }

    .usuario-lista li {
      margin-bottom: 0.5rem;
    }

    .usuario-link {
      display: flex;
      align-items: center;
      gap: 1rem;
      padding: 0.75rem;
      background: rgba(255,255,255,0.05);
      border-radius: 8px;
      text-decoration: none;
      color: white;
      transition: all 0.3s;
    }

    .usuario-link:hover {
      background: rgba(255,255,255,0.15);
      transform: translateX(5px);
    }

    .usuario-link.active {
      background: #3498db;
    }

    .avatar {
      width: 40px;
      height: 40px;
      background: linear-gradient(135deg, #667eea, #764ba2);
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: bold;
      font-size: 1.1rem;
    }

    .usuario-info {
      display: flex;
      flex-direction: column;
    }

    .usuario-info strong {
      font-size: 0.95rem;
    }

    .usuario-info small {
      color: #bdc3c7;
      font-size: 0.8rem;
    }

    .content {
      background: #ecf0f1;
      padding: 2rem;
    }

    .placeholder {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      height: 100%;
      color: #7f8c8d;
    }

    .placeholder-icon {
      font-size: 4rem;
      margin-bottom: 1rem;
    }

    .placeholder p {
      font-size: 1.2rem;
    }
  `]
})
export class UsuarioComponent {
  usuarios: Usuario[] = [
    { id: 1, nombre: 'Ana García', email: 'ana@email.com', rol: 'Administrador' },
    { id: 2, nombre: 'Carlos López', email: 'carlos@email.com', rol: 'Editor' },
    { id: 3, nombre: 'María Rodríguez', email: 'maria@email.com', rol: 'Usuario' },
    { id: 4, nombre: 'Pedro Martínez', email: 'pedro@email.com', rol: 'Moderador' },
    { id: 5, nombre: 'Laura Sánchez', email: 'laura@email.com', rol: 'Usuario' }
  ];

  // Detectar si hay una ruta hija activa
  get tieneRutaHija(): boolean {
    return window.location.pathname !== '/usuarios';
  }
}
