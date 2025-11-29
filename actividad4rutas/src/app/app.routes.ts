import { Routes } from '@angular/router';
import { InicioComponent } from './inicio/inicio.component';
import { LoginComponent } from './login/login.component';
import { authGuard, canMatchGuard } from './auth/auth.guard';

export const routes: Routes = [
  { 
    path: '', 
    redirectTo: 'inicio', 
    pathMatch: 'full' 
  },
  { 
    path: 'inicio', 
    component: InicioComponent 
  },
  { 
    path: 'login', 
    component: LoginComponent 
  },
  { 
    // 🛡️ RUTA PROTEGIDA CON GUARDS
    path: 'admin',
    loadChildren: () => import('./admin/admin.routes').then(m => m.ADMIN_ROUTES),
    canActivate: [authGuard],    // Verifica antes de activar la ruta
    canMatch: [canMatchGuard]    // Previene carga del módulo si no está autenticado
  }
];
