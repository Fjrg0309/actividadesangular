import { Component } from '@angular/core';
import { RegistroAvanzadoComponent } from './registro-avanzado/registro-avanzado.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RegistroAvanzadoComponent],
  template: `
    <main>
      <app-registro-avanzado></app-registro-avanzado>
    </main>
  `,
  styles: [`
    main {
      min-height: 100vh;
      background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%);
      padding: 2rem 0;
    }
  `]
})
export class App {}
