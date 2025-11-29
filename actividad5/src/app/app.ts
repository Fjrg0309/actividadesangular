import { Component } from '@angular/core';
import { PerfilUsuarioComponent } from './perfil-usuario/perfil-usuario.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [PerfilUsuarioComponent],
  template: `
    <main>
      <app-perfil-usuario></app-perfil-usuario>
    </main>
  `,
  styles: [`
    main {
      min-height: 100vh;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      padding: 1rem 0;
    }
  `]
})
export class App {}
