import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  // Estado de autenticación reactivo
  private loggedIn = signal(false);
  
  // Usuario simulado
  private currentUser = signal<{ nombre: string; rol: string } | null>(null);

  /**
   * Verifica si el usuario está autenticado
   */
  isLoggedIn(): boolean {
    return this.loggedIn();
  }

  /**
   * Obtiene el estado como signal (para uso reactivo en templates)
   */
  get isAuthenticated() {
    return this.loggedIn.asReadonly();
  }

  /**
   * Obtiene el usuario actual
   */
  getUser() {
    return this.currentUser.asReadonly();
  }

  /**
   * Simula el proceso de login
   */
  login(username: string, password: string): boolean {
    // Simulación: cualquier usuario/contraseña funciona
    // En una app real, esto haría una llamada HTTP
    if (username && password) {
      this.loggedIn.set(true);
      this.currentUser.set({
        nombre: username,
        rol: 'Administrador'
      });
      console.log('✅ Login exitoso:', username);
      return true;
    }
    return false;
  }

  /**
   * Cierra la sesión del usuario
   */
  logout(): void {
    this.loggedIn.set(false);
    this.currentUser.set(null);
    console.log('🚪 Sesión cerrada');
  }
}
