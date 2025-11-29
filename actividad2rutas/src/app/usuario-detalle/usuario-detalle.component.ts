import { Component, OnInit, OnDestroy } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Subscription } from 'rxjs';

interface Usuario {
  id: number;
  nombre: string;
  email: string;
  rol: string;
  telefono: string;
  fechaRegistro: string;
  activo: boolean;
}

@Component({
  selector: 'app-usuario-detalle',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="detalle-card" *ngIf="usuario">
      <div class="header">
        <div class="avatar-grande">{{ usuario.nombre.charAt(0) }}</div>
        <div class="header-info">
          <h2>{{ usuario.nombre }}</h2>
          <span class="rol-badge" [class]="usuario.rol.toLowerCase()">{{ usuario.rol }}</span>
        </div>
      </div>

      <div class="info-section">
        <h3>📋 Información del Usuario</h3>
        
        <div class="info-grid">
          <div class="info-item">
            <label>ID:</label>
            <span>#{{ usuario.id }}</span>
          </div>
          <div class="info-item">
            <label>Email:</label>
            <span>{{ usuario.email }}</span>
          </div>
          <div class="info-item">
            <label>Teléfono:</label>
            <span>{{ usuario.telefono }}</span>
          </div>
          <div class="info-item">
            <label>Fecha de Registro:</label>
            <span>{{ usuario.fechaRegistro }}</span>
          </div>
          <div class="info-item">
            <label>Estado:</label>
            <span class="estado" [class.activo]="usuario.activo" [class.inactivo]="!usuario.activo">
              {{ usuario.activo ? '✅ Activo' : '❌ Inactivo' }}
            </span>
          </div>
        </div>
      </div>

      <div class="acciones">
        <button class="btn btn-editar">✏️ Editar</button>
        <button class="btn btn-mensaje">💬 Enviar Mensaje</button>
      </div>

      <div class="ruta-info">
        <small>📍 Ruta actual: /usuarios/{{ usuario.id }}</small>
        <small>🔑 Parámetro ID obtenido con ActivatedRoute</small>
      </div>
    </div>

    <div class="no-usuario" *ngIf="!usuario">
      <p>⚠️ Usuario no encontrado</p>
      <a routerLink="/usuarios">Volver a la lista</a>
    </div>
  `,
  styles: [`
    .detalle-card {
      background: white;
      border-radius: 12px;
      box-shadow: 0 4px 20px rgba(0,0,0,0.1);
      overflow: hidden;
    }

    .header {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      padding: 2rem;
      display: flex;
      align-items: center;
      gap: 1.5rem;
      color: white;
    }

    .avatar-grande {
      width: 80px;
      height: 80px;
      background: rgba(255,255,255,0.2);
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 2.5rem;
      font-weight: bold;
    }

    .header-info h2 {
      margin: 0 0 0.5rem 0;
      font-size: 1.8rem;
    }

    .rol-badge {
      padding: 0.3rem 1rem;
      border-radius: 20px;
      font-size: 0.85rem;
      font-weight: 600;
      text-transform: uppercase;
    }

    .rol-badge.administrador { background: #e74c3c; }
    .rol-badge.editor { background: #f39c12; }
    .rol-badge.moderador { background: #9b59b6; }
    .rol-badge.usuario { background: #27ae60; }

    .info-section {
      padding: 2rem;
    }

    .info-section h3 {
      color: #2c3e50;
      margin: 0 0 1.5rem 0;
      padding-bottom: 0.75rem;
      border-bottom: 2px solid #ecf0f1;
    }

    .info-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 1.5rem;
    }

    .info-item {
      display: flex;
      flex-direction: column;
      gap: 0.3rem;
    }

    .info-item label {
      color: #7f8c8d;
      font-size: 0.85rem;
      font-weight: 600;
      text-transform: uppercase;
    }

    .info-item span {
      color: #2c3e50;
      font-size: 1.1rem;
    }

    .estado.activo { color: #27ae60; }
    .estado.inactivo { color: #e74c3c; }

    .acciones {
      padding: 0 2rem 2rem;
      display: flex;
      gap: 1rem;
    }

    .btn {
      padding: 0.75rem 1.5rem;
      border: none;
      border-radius: 8px;
      font-size: 1rem;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.3s;
    }

    .btn-editar {
      background: #3498db;
      color: white;
    }

    .btn-editar:hover {
      background: #2980b9;
    }

    .btn-mensaje {
      background: #ecf0f1;
      color: #2c3e50;
    }

    .btn-mensaje:hover {
      background: #bdc3c7;
    }

    .ruta-info {
      background: #f8f9fa;
      padding: 1rem 2rem;
      display: flex;
      flex-direction: column;
      gap: 0.3rem;
    }

    .ruta-info small {
      color: #7f8c8d;
      font-family: monospace;
    }

    .no-usuario {
      text-align: center;
      padding: 3rem;
      background: white;
      border-radius: 12px;
    }

    .no-usuario a {
      color: #3498db;
    }
  `]
})
export class UsuarioDetalleComponent implements OnInit, OnDestroy {
  usuario: Usuario | null = null;
  private subscription: Subscription | null = null;

  // Base de datos simulada
  private usuarios: Usuario[] = [
    { id: 1, nombre: 'Ana García', email: 'ana@email.com', rol: 'Administrador', telefono: '+34 612 345 678', fechaRegistro: '15/01/2024', activo: true },
    { id: 2, nombre: 'Carlos López', email: 'carlos@email.com', rol: 'Editor', telefono: '+34 623 456 789', fechaRegistro: '22/02/2024', activo: true },
    { id: 3, nombre: 'María Rodríguez', email: 'maria@email.com', rol: 'Usuario', telefono: '+34 634 567 890', fechaRegistro: '10/03/2024', activo: false },
    { id: 4, nombre: 'Pedro Martínez', email: 'pedro@email.com', rol: 'Moderador', telefono: '+34 645 678 901', fechaRegistro: '05/04/2024', activo: true },
    { id: 5, nombre: 'Laura Sánchez', email: 'laura@email.com', rol: 'Usuario', telefono: '+34 656 789 012', fechaRegistro: '18/05/2024', activo: true }
  ];

  constructor(private route: ActivatedRoute) {}

  ngOnInit(): void {
    // Suscribirse a los cambios de parámetros de ruta
    this.subscription = this.route.paramMap.subscribe(params => {
      const id = Number(params.get('id'));
      this.usuario = this.usuarios.find(u => u.id === id) || null;
      console.log('ID obtenido de la ruta:', id);
      console.log('Usuario encontrado:', this.usuario);
    });
  }

  ngOnDestroy(): void {
    // Limpiar suscripción para evitar memory leaks
    if (this.subscription) {
      this.subscription.unsubscribe();
    }
  }
}
