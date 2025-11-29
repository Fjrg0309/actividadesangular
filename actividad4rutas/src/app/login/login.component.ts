import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, ActivatedRoute, RouterLink } from '@angular/router';
import { AuthService } from '../auth/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  template: `
    <div class="login-container">
      <div class="login-card">
        <div class="login-header">
          <h2>🔐 Iniciar Sesión</h2>
          <p>Ingresa tus credenciales para acceder al panel de administración</p>
        </div>

        @if (errorMessage) {
          <div class="error-message">
            ❌ {{ errorMessage }}
          </div>
        }

        @if (returnUrl && returnUrl !== '/') {
          <div class="info-message">
            ℹ️ Debes iniciar sesión para acceder a <strong>{{ returnUrl }}</strong>
          </div>
        }

        <form (ngSubmit)="onLogin()" class="login-form">
          <div class="form-group">
            <label for="username">👤 Usuario</label>
            <input 
              type="text" 
              id="username"
              [(ngModel)]="username" 
              name="username"
              placeholder="Ingresa tu usuario"
              required
            >
          </div>

          <div class="form-group">
            <label for="password">🔑 Contraseña</label>
            <input 
              type="password" 
              id="password"
              [(ngModel)]="password" 
              name="password"
              placeholder="Ingresa tu contraseña"
              required
            >
          </div>

          <button type="submit" class="btn-login" [disabled]="!username || !password">
            Iniciar Sesión
          </button>
        </form>

        <div class="login-footer">
          <p>💡 <strong>Tip:</strong> Usa cualquier usuario y contraseña para probar</p>
          <a routerLink="/inicio" class="link-back">← Volver al inicio</a>
        </div>
      </div>

      <div class="demo-info">
        <h3>📚 Actividad 4: Route Guards</h3>
        <div class="concept-list">
          <div class="concept">
            <strong>CanActivate</strong>
            <p>Verifica si el usuario puede acceder a una ruta</p>
          </div>
          <div class="concept">
            <strong>CanMatch</strong>
            <p>Previene la carga del módulo lazy si no está autorizado</p>
          </div>
          <div class="concept">
            <strong>Redirección</strong>
            <p>Si no hay login, redirige a esta página automáticamente</p>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .login-container {
      display: flex;
      justify-content: center;
      align-items: flex-start;
      gap: 2rem;
      padding: 2rem;
      min-height: calc(100vh - 120px);
      background: linear-gradient(135deg, #f5f7fa 0%, #e4e8eb 100%);
    }

    .login-card {
      background: white;
      border-radius: 16px;
      padding: 2rem;
      width: 100%;
      max-width: 400px;
      box-shadow: 0 10px 40px rgba(0,0,0,0.1);
    }

    .login-header {
      text-align: center;
      margin-bottom: 1.5rem;
    }

    .login-header h2 {
      color: #2c3e50;
      margin: 0 0 0.5rem 0;
    }

    .login-header p {
      color: #7f8c8d;
      margin: 0;
      font-size: 0.9rem;
    }

    .error-message {
      background: #fee;
      color: #c0392b;
      padding: 1rem;
      border-radius: 8px;
      margin-bottom: 1rem;
      text-align: center;
    }

    .info-message {
      background: #e3f2fd;
      color: #1976d2;
      padding: 1rem;
      border-radius: 8px;
      margin-bottom: 1rem;
      text-align: center;
      font-size: 0.9rem;
    }

    .login-form {
      display: flex;
      flex-direction: column;
      gap: 1.25rem;
    }

    .form-group {
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
    }

    .form-group label {
      color: #2c3e50;
      font-weight: 600;
      font-size: 0.9rem;
    }

    .form-group input {
      padding: 0.875rem 1rem;
      border: 2px solid #e0e0e0;
      border-radius: 10px;
      font-size: 1rem;
      transition: all 0.3s;
    }

    .form-group input:focus {
      outline: none;
      border-color: #3498db;
      box-shadow: 0 0 0 3px rgba(52, 152, 219, 0.1);
    }

    .btn-login {
      padding: 1rem;
      background: linear-gradient(135deg, #3498db, #2980b9);
      color: white;
      border: none;
      border-radius: 10px;
      font-size: 1.1rem;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.3s;
      margin-top: 0.5rem;
    }

    .btn-login:hover:not(:disabled) {
      transform: translateY(-2px);
      box-shadow: 0 5px 20px rgba(52, 152, 219, 0.4);
    }

    .btn-login:disabled {
      background: #bdc3c7;
      cursor: not-allowed;
    }

    .login-footer {
      margin-top: 1.5rem;
      text-align: center;
      padding-top: 1.5rem;
      border-top: 1px solid #ecf0f1;
    }

    .login-footer p {
      color: #7f8c8d;
      font-size: 0.85rem;
      margin: 0 0 1rem 0;
    }

    .link-back {
      color: #3498db;
      text-decoration: none;
      font-weight: 500;
    }

    .link-back:hover {
      text-decoration: underline;
    }

    .demo-info {
      background: white;
      border-radius: 16px;
      padding: 2rem;
      max-width: 350px;
      box-shadow: 0 10px 40px rgba(0,0,0,0.1);
    }

    .demo-info h3 {
      color: #2c3e50;
      margin: 0 0 1.5rem 0;
      text-align: center;
    }

    .concept-list {
      display: flex;
      flex-direction: column;
      gap: 1rem;
    }

    .concept {
      background: #f8f9fa;
      padding: 1rem;
      border-radius: 8px;
      border-left: 4px solid #3498db;
    }

    .concept strong {
      color: #2c3e50;
      display: block;
      margin-bottom: 0.25rem;
    }

    .concept p {
      color: #7f8c8d;
      font-size: 0.85rem;
      margin: 0;
    }
  `]
})
export class LoginComponent {
  private authService = inject(AuthService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  username = '';
  password = '';
  errorMessage = '';
  returnUrl = '';

  ngOnInit() {
    // Captura la URL de retorno del query param
    this.returnUrl = this.route.snapshot.queryParams['returnUrl'] || '/admin';
    
    // Si ya está logueado, redirige directamente
    if (this.authService.isLoggedIn()) {
      this.router.navigate([this.returnUrl]);
    }
  }

  onLogin() {
    if (this.authService.login(this.username, this.password)) {
      console.log('🎉 Redirigiendo a:', this.returnUrl);
      this.router.navigate([this.returnUrl]);
    } else {
      this.errorMessage = 'Credenciales inválidas';
    }
  }
}
