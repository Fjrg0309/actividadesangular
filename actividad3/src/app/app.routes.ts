import { Routes } from '@angular/router';
import { FacturaComponent } from './factura.component';

export const routes: Routes = [
  { path: '', redirectTo: '/factura', pathMatch: 'full' },
  { path: 'factura', component: FacturaComponent }
];
