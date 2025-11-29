import { Routes } from '@angular/router';
import { InicioComponent } from './inicio/inicio.component';
import { UsuarioComponent } from './usuario/usuario.component';
import { UsuarioDetalleComponent } from './usuario-detalle/usuario-detalle.component';

export const routes: Routes = [
  { path: 'inicio', component: InicioComponent },
  { 
    path: 'usuarios', 
    component: UsuarioComponent,
    children: [
      { path: ':id', component: UsuarioDetalleComponent }
    ]
  },
  { path: '', redirectTo: 'inicio', pathMatch: 'full' }
];
