import { inject } from '@angular/core';
import { 
  CanActivateFn, 
  CanMatchFn,
  Router, 
  ActivatedRouteSnapshot, 
  RouterStateSnapshot,
  Route,
  UrlSegment
} from '@angular/router';
import { AuthService } from './auth.service';

/**
 * Guard funcional para CanActivate
 * Protege rutas verificando si el usuario está autenticado
 */
export const authGuard: CanActivateFn = (
  route: ActivatedRouteSnapshot,
  state: RouterStateSnapshot
) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  if (authService.isLoggedIn()) {
    console.log('✅ Acceso permitido a:', state.url);
    return true;
  }

  // Usuario no autenticado - redirigir a login
  console.log('❌ Acceso denegado a:', state.url);
  console.log('🔄 Redirigiendo a /login...');
  
  // Guardamos la URL intentada para redirigir después del login
  return router.createUrlTree(['/login'], {
    queryParams: { returnUrl: state.url }
  });
};

/**
 * Guard funcional para CanMatch (antes CanLoad)
 * Previene la carga del módulo lazy si no está autenticado
 */
export const canMatchGuard: CanMatchFn = (
  route: Route,
  segments: UrlSegment[]
) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  if (authService.isLoggedIn()) {
    console.log('✅ Módulo puede cargarse');
    return true;
  }

  console.log('❌ Módulo bloqueado - Usuario no autenticado');
  return router.createUrlTree(['/login']);
};
