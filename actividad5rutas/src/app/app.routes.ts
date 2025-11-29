import { Routes } from '@angular/router';
import { InicioComponent } from './inicio/inicio.component';
import { ProductosComponent } from './productos/productos.component';
import { AcercaComponent } from './acerca/acerca.component';
import { NotFoundComponent } from './not-found/not-found.component';

export const routes: Routes = [
  // Rutas normales
  { 
    path: 'inicio', 
    component: InicioComponent 
  },
  { 
    path: 'productos', 
    component: ProductosComponent 
  },
  { 
    path: 'acerca', 
    component: AcercaComponent 
  },
  
  // 🔄 REDIRECCIÓN: Redirige la ruta raíz a /inicio
  { 
    path: '', 
    redirectTo: 'inicio', 
    pathMatch: 'full' 
  },
  
  // 🚫 WILDCARD: Captura cualquier ruta no definida (404)
  // ⚠️ Importante: Esta ruta debe ir AL FINAL
  { 
    path: '**', 
    component: NotFoundComponent 
  }
];
