import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink, ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-inicio',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="container">
      <h2>🏠 Inicio</h2>
      
      <!-- Banner de Promoción -->
      @if (promoActiva()) {
        <div class="promo-banner" [class]="promoActiva()">
          @switch (promoActiva()) {
            @case ('blackFriday') {
              <span>🖤 ¡BLACK FRIDAY! Hasta 70% de descuento</span>
            }
            @case ('navidad') {
              <span>🎄 ¡OFERTAS NAVIDEÑAS! Envío gratis en todo</span>
            }
            @case ('verano') {
              <span>☀️ ¡REBAJAS DE VERANO! 2x1 en productos seleccionados</span>
            }
            @default {
              <span>🎉 ¡Promoción especial: {{ promoActiva() }}!</span>
            }
          }
          <button class="btn-close" (click)="cerrarPromo()">✕</button>
        </div>
      }

      <!-- Query Params Info -->
      <div class="query-info">
        <h3>📋 Query Parameters Actuales:</h3>
        @if (queryParams() && Object.keys(queryParams()).length > 0) {
          <div class="params-list">
            @for (key of Object.keys(queryParams()); track key) {
              <div class="param-item">
                <span class="param-key">{{ key }}:</span>
                <span class="param-value">{{ queryParams()[key] }}</span>
              </div>
            }
          </div>
        } @else {
          <p class="no-params">No hay query params en la URL actual</p>
        }
      </div>

      <div class="content">
        <p>Bienvenido a la Actividad 5: Navigation Extras y Redirecciones</p>
        
        <!-- Navegación con Query Params -->
        <div class="nav-section">
          <h3>🔗 Navegación con Query Parameters</h3>
          <p>Haz clic en los botones para navegar con diferentes parámetros:</p>
          
          <div class="nav-buttons">
            <button class="btn promo-black" (click)="navegarConQuery('blackFriday')">
              🖤 Black Friday
            </button>
            <button class="btn promo-navidad" (click)="navegarConQuery('navidad')">
              🎄 Navidad
            </button>
            <button class="btn promo-verano" (click)="navegarConQuery('verano')">
              ☀️ Verano
            </button>
            <button class="btn promo-custom" (click)="navegarConMultiplesParams()">
              📦 Múltiples Params
            </button>
          </div>
        </div>

        <!-- Código de ejemplo -->
        <div class="code-section">
          <h3>📝 Código utilizado:</h3>
          <div class="code-block">
            <pre>
// Navegación programática con queryParams
this.router.navigate(['/inicio'], &#123;
  queryParams: &#123; promo: 'blackFriday' &#125;
&#125;);

// Leer query params con ActivatedRoute
this.route.queryParams.subscribe(params => &#123;
  console.log(params['promo']); // 'blackFriday'
&#125;);</pre>
          </div>
        </div>

        <!-- Navegación a otras rutas -->
        <div class="nav-section">
          <h3>🧭 Navegación a otras rutas</h3>
          <div class="nav-cards">
            <a routerLink="/productos" class="nav-card">
              <span class="icon">🛍️</span>
              <span class="label">Productos</span>
            </a>
            <a routerLink="/acerca" class="nav-card">
              <span class="icon">ℹ️</span>
              <span class="label">Acerca de</span>
            </a>
            <a routerLink="/ruta-que-no-existe" class="nav-card error">
              <span class="icon">❌</span>
              <span class="label">Probar 404</span>
            </a>
          </div>
        </div>

        <!-- Info sobre redirecciones -->
        <div class="info-card">
          <h3>🔄 Redirecciones configuradas</h3>
          <ul>
            <li><code>/</code> → redirige a <code>/inicio</code> (redirectTo)</li>
            <li><code>/**</code> → muestra <code>NotFoundComponent</code> (wildcard)</li>
          </ul>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .container {
      max-width: 900px;
      margin: 0 auto;
      padding: 2rem;
    }

    h2 {
      color: #2c3e50;
      text-align: center;
      margin-bottom: 1.5rem;
    }

    .promo-banner {
      padding: 1rem 2rem;
      border-radius: 10px;
      text-align: center;
      font-weight: 600;
      font-size: 1.1rem;
      margin-bottom: 1.5rem;
      display: flex;
      justify-content: center;
      align-items: center;
      gap: 1rem;
      animation: slideDown 0.3s ease;
    }

    @keyframes slideDown {
      from { transform: translateY(-20px); opacity: 0; }
      to { transform: translateY(0); opacity: 1; }
    }

    .promo-banner.blackFriday {
      background: linear-gradient(135deg, #2c3e50, #1a1a2e);
      color: #f39c12;
    }

    .promo-banner.navidad {
      background: linear-gradient(135deg, #c0392b, #27ae60);
      color: white;
    }

    .promo-banner.verano {
      background: linear-gradient(135deg, #f39c12, #e74c3c);
      color: white;
    }

    .btn-close {
      background: rgba(255,255,255,0.2);
      border: none;
      color: white;
      width: 28px;
      height: 28px;
      border-radius: 50%;
      cursor: pointer;
      font-size: 1rem;
    }

    .query-info {
      background: #e8f4f8;
      border: 2px solid #3498db;
      border-radius: 12px;
      padding: 1.5rem;
      margin-bottom: 1.5rem;
    }

    .query-info h3 {
      margin: 0 0 1rem 0;
      color: #2980b9;
    }

    .params-list {
      display: flex;
      flex-wrap: wrap;
      gap: 0.75rem;
    }

    .param-item {
      background: white;
      padding: 0.5rem 1rem;
      border-radius: 20px;
      border: 1px solid #3498db;
    }

    .param-key {
      color: #e74c3c;
      font-weight: 600;
    }

    .param-value {
      color: #27ae60;
      font-weight: 600;
      margin-left: 0.25rem;
    }

    .no-params {
      color: #7f8c8d;
      margin: 0;
      font-style: italic;
    }

    .content > p {
      text-align: center;
      color: #555;
      font-size: 1.1rem;
      margin-bottom: 2rem;
    }

    .nav-section {
      background: white;
      border-radius: 12px;
      padding: 1.5rem;
      margin-bottom: 1.5rem;
      box-shadow: 0 4px 15px rgba(0,0,0,0.05);
    }

    .nav-section h3 {
      margin: 0 0 0.5rem 0;
      color: #2c3e50;
    }

    .nav-section > p {
      color: #7f8c8d;
      margin: 0 0 1rem 0;
    }

    .nav-buttons {
      display: flex;
      flex-wrap: wrap;
      gap: 1rem;
    }

    .btn {
      padding: 0.875rem 1.5rem;
      border: none;
      border-radius: 10px;
      font-weight: 600;
      font-size: 1rem;
      cursor: pointer;
      transition: all 0.3s;
    }

    .btn:hover {
      transform: translateY(-3px);
      box-shadow: 0 5px 15px rgba(0,0,0,0.2);
    }

    .promo-black {
      background: linear-gradient(135deg, #2c3e50, #1a1a2e);
      color: #f39c12;
    }

    .promo-navidad {
      background: linear-gradient(135deg, #c0392b, #e74c3c);
      color: white;
    }

    .promo-verano {
      background: linear-gradient(135deg, #f39c12, #e67e22);
      color: white;
    }

    .promo-custom {
      background: linear-gradient(135deg, #9b59b6, #8e44ad);
      color: white;
    }

    .code-section {
      background: white;
      border-radius: 12px;
      padding: 1.5rem;
      margin-bottom: 1.5rem;
      box-shadow: 0 4px 15px rgba(0,0,0,0.05);
    }

    .code-section h3 {
      margin: 0 0 1rem 0;
      color: #2c3e50;
    }

    .code-block {
      background: #2d3748;
      border-radius: 8px;
      padding: 1.5rem;
      overflow-x: auto;
    }

    .code-block pre {
      margin: 0;
      color: #e2e8f0;
      font-family: 'Consolas', monospace;
      font-size: 0.85rem;
      line-height: 1.6;
    }

    .nav-cards {
      display: flex;
      gap: 1rem;
      flex-wrap: wrap;
    }

    .nav-card {
      flex: 1;
      min-width: 150px;
      padding: 1.5rem;
      background: linear-gradient(135deg, #667eea, #764ba2);
      color: white;
      text-decoration: none;
      border-radius: 12px;
      text-align: center;
      transition: all 0.3s;
    }

    .nav-card:hover {
      transform: translateY(-5px);
      box-shadow: 0 10px 25px rgba(102, 126, 234, 0.4);
    }

    .nav-card.error {
      background: linear-gradient(135deg, #e74c3c, #c0392b);
    }

    .nav-card.error:hover {
      box-shadow: 0 10px 25px rgba(231, 76, 60, 0.4);
    }

    .nav-card .icon {
      display: block;
      font-size: 2rem;
      margin-bottom: 0.5rem;
    }

    .nav-card .label {
      font-weight: 600;
    }

    .info-card {
      background: #f0fff4;
      border: 2px solid #27ae60;
      border-radius: 12px;
      padding: 1.5rem;
    }

    .info-card h3 {
      margin: 0 0 1rem 0;
      color: #27ae60;
    }

    .info-card ul {
      margin: 0;
      padding-left: 1.5rem;
    }

    .info-card li {
      padding: 0.4rem 0;
      color: #2c3e50;
    }

    .info-card code {
      background: #d4edda;
      padding: 0.2rem 0.5rem;
      border-radius: 4px;
      color: #155724;
    }
  `]
})
export class InicioComponent implements OnInit {
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  promoActiva = signal<string | null>(null);
  queryParams = signal<Record<string, string>>({});
  
  // Para usar Object.keys en el template
  Object = Object;

  ngOnInit() {
    // Suscribirse a los query params
    this.route.queryParams.subscribe(params => {
      this.queryParams.set({ ...params });
      
      // Activar promo si existe
      if (params['promo']) {
        this.promoActiva.set(params['promo']);
        console.log('🎉 Promoción detectada:', params['promo']);
      }
    });
  }

  /**
   * Navegación programática con query params
   */
  navegarConQuery(promo: string) {
    this.router.navigate(['/inicio'], {
      queryParams: { promo }
    });
  }

  /**
   * Navegación con múltiples parámetros
   */
  navegarConMultiplesParams() {
    this.router.navigate(['/inicio'], {
      queryParams: {
        promo: 'especial',
        descuento: '25',
        categoria: 'electronica',
        origen: 'banner'
      }
    });
  }

  cerrarPromo() {
    this.promoActiva.set(null);
    // Limpiar query params de la URL
    this.router.navigate(['/inicio']);
  }
}
