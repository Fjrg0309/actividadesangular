import { Routes } from '@angular/router';
import { AdminDashboardComponent } from './admin-dashboard/admin-dashboard.component';
import { AdminUsuariosComponent } from './admin-usuarios/admin-usuarios.component';
import { AdminConfiguracionComponent } from './admin-configuracion/admin-configuracion.component';

export const ADMIN_ROUTES: Routes = [
  { 
    path: '', 
    component: AdminDashboardComponent 
  },
  { 
    path: 'usuarios', 
    component: AdminUsuariosComponent 
  },
  { 
    path: 'configuracion', 
    component: AdminConfiguracionComponent 
  }
];
