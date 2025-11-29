import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-admin-configuracion',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive, FormsModule],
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
        <h1>⚙️ Configuración del Sistema</h1>
        
        <div class="config-section">
          <h3>🌐 Configuración General</h3>
          
          <div class="config-item">
            <div class="config-info">
              <label>Nombre del Sitio</label>
              <p>El nombre que aparecerá en el título del navegador</p>
            </div>
            <input type="text" [(ngModel)]="config.nombreSitio" class="config-input">
          </div>
          
          <div class="config-item">
            <div class="config-info">
              <label>Modo Mantenimiento</label>
              <p>Activa el modo de mantenimiento para visitantes</p>
            </div>
            <label class="switch">
              <input type="checkbox" [(ngModel)]="config.modoMantenimiento">
              <span class="slider"></span>
            </label>
          </div>
          
          <div class="config-item">
            <div class="config-info">
              <label>Registro de Usuarios</label>
              <p>Permitir que nuevos usuarios se registren</p>
            </div>
            <label class="switch">
              <input type="checkbox" [(ngModel)]="config.registroAbierto">
              <span class="slider"></span>
            </label>
          </div>
        </div>
        
        <div class="config-section">
          <h3>📧 Configuración de Email</h3>
          
          <div class="config-item">
            <div class="config-info">
              <label>Email de Notificaciones</label>
              <p>Dirección para recibir notificaciones del sistema</p>
            </div>
            <input type="email" [(ngModel)]="config.emailNotificaciones" class="config-input">
          </div>
          
          <div class="config-item">
            <div class="config-info">
              <label>Notificaciones por Email</label>
              <p>Recibir alertas por correo electrónico</p>
            </div>
            <label class="switch">
              <input type="checkbox" [(ngModel)]="config.notificacionesEmail">
              <span class="slider"></span>
            </label>
          </div>
        </div>
        
        <button class="btn-guardar" (click)="guardarConfiguracion()">
          💾 Guardar Configuración
        </button>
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

    .main-content h1 {
      margin: 0 0 2rem 0;
      color: #2c3e50;
    }

    .config-section {
      background: white;
      border-radius: 12px;
      padding: 1.5rem;
      margin-bottom: 1.5rem;
      box-shadow: 0 4px 15px rgba(0,0,0,0.05);
    }

    .config-section h3 {
      margin: 0 0 1.5rem 0;
      color: #2c3e50;
      padding-bottom: 0.75rem;
      border-bottom: 2px solid #ecf0f1;
    }

    .config-item {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 1rem 0;
      border-bottom: 1px solid #ecf0f1;
    }

    .config-item:last-child {
      border-bottom: none;
    }

    .config-info label {
      display: block;
      color: #2c3e50;
      font-weight: 600;
      margin-bottom: 0.25rem;
    }

    .config-info p {
      margin: 0;
      color: #7f8c8d;
      font-size: 0.9rem;
    }

    .config-input {
      padding: 0.75rem 1rem;
      border: 2px solid #ecf0f1;
      border-radius: 8px;
      font-size: 1rem;
      width: 300px;
      transition: all 0.3s;
    }

    .config-input:focus {
      outline: none;
      border-color: #3498db;
    }

    /* Toggle Switch */
    .switch {
      position: relative;
      display: inline-block;
      width: 60px;
      height: 34px;
    }

    .switch input {
      opacity: 0;
      width: 0;
      height: 0;
    }

    .slider {
      position: absolute;
      cursor: pointer;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background-color: #ccc;
      transition: 0.4s;
      border-radius: 34px;
    }

    .slider:before {
      position: absolute;
      content: "";
      height: 26px;
      width: 26px;
      left: 4px;
      bottom: 4px;
      background-color: white;
      transition: 0.4s;
      border-radius: 50%;
    }

    input:checked + .slider {
      background-color: #27ae60;
    }

    input:checked + .slider:before {
      transform: translateX(26px);
    }

    .btn-guardar {
      padding: 1rem 2rem;
      background: linear-gradient(135deg, #3498db, #2980b9);
      color: white;
      border: none;
      border-radius: 8px;
      font-size: 1.1rem;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.3s;
    }

    .btn-guardar:hover {
      transform: translateY(-2px);
      box-shadow: 0 5px 20px rgba(52, 152, 219, 0.4);
    }
  `]
})
export class AdminConfiguracionComponent {
  config = {
    nombreSitio: 'Mi Aplicación Angular',
    modoMantenimiento: false,
    registroAbierto: true,
    emailNotificaciones: 'admin@example.com',
    notificacionesEmail: true
  };

  guardarConfiguracion() {
    console.log('Configuración guardada:', this.config);
    alert('✅ Configuración guardada correctamente');
  }
}
