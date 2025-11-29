import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CurrencyPipe } from '@angular/common';

@Component({
  selector: 'app-productos',
  standalone: true,
  imports: [RouterLink, CurrencyPipe],
  template: `
    <div class="container">
      <h2>🛍️ Productos</h2>
      
      <div class="products-grid">
        @for (producto of productos; track producto.id) {
          <div class="product-card">
            <div class="product-emoji">{{ producto.emoji }}</div>
            <h3>{{ producto.nombre }}</h3>
            <p class="price">{{ producto.precio | currency:'EUR' }}</p>
            <button class="btn-add">Añadir al carrito</button>
          </div>
        }
      </div>

      <div class="nav-section">
        <a routerLink="/inicio" class="btn-back">← Volver al Inicio</a>
        <a routerLink="/inicio" [queryParams]="{promo: 'blackFriday'}" class="btn-promo">
          🖤 Ver con promo Black Friday
        </a>
      </div>
    </div>
  `,
  styles: [`
    .container {
      max-width: 1000px;
      margin: 0 auto;
      padding: 2rem;
    }

    h2 {
      color: #2c3e50;
      text-align: center;
      margin-bottom: 2rem;
    }

    .products-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
      gap: 1.5rem;
      margin-bottom: 2rem;
    }

    .product-card {
      background: white;
      border-radius: 16px;
      padding: 1.5rem;
      text-align: center;
      box-shadow: 0 4px 15px rgba(0,0,0,0.1);
      transition: all 0.3s;
    }

    .product-card:hover {
      transform: translateY(-5px);
      box-shadow: 0 10px 30px rgba(0,0,0,0.15);
    }

    .product-emoji {
      font-size: 4rem;
      margin-bottom: 1rem;
    }

    .product-card h3 {
      margin: 0 0 0.5rem 0;
      color: #2c3e50;
    }

    .price {
      font-size: 1.5rem;
      font-weight: 700;
      color: #27ae60;
      margin: 0 0 1rem 0;
    }

    .btn-add {
      width: 100%;
      padding: 0.75rem;
      background: linear-gradient(135deg, #3498db, #2980b9);
      color: white;
      border: none;
      border-radius: 8px;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.3s;
    }

    .btn-add:hover {
      background: linear-gradient(135deg, #2980b9, #1f6da8);
    }

    .nav-section {
      display: flex;
      justify-content: center;
      gap: 1rem;
      flex-wrap: wrap;
    }

    .btn-back, .btn-promo {
      padding: 1rem 2rem;
      border-radius: 10px;
      text-decoration: none;
      font-weight: 600;
      transition: all 0.3s;
    }

    .btn-back {
      background: #ecf0f1;
      color: #2c3e50;
    }

    .btn-back:hover {
      background: #bdc3c7;
    }

    .btn-promo {
      background: linear-gradient(135deg, #2c3e50, #1a1a2e);
      color: #f39c12;
    }

    .btn-promo:hover {
      transform: translateY(-2px);
      box-shadow: 0 5px 15px rgba(0,0,0,0.3);
    }
  `]
})
export class ProductosComponent {
  productos = [
    { id: 1, nombre: 'Laptop Pro', precio: 1299.99, emoji: '💻' },
    { id: 2, nombre: 'Smartphone X', precio: 899.99, emoji: '📱' },
    { id: 3, nombre: 'Auriculares BT', precio: 199.99, emoji: '🎧' },
    { id: 4, nombre: 'Smartwatch', precio: 349.99, emoji: '⌚' },
    { id: 5, nombre: 'Tablet Air', precio: 599.99, emoji: '📲' },
    { id: 6, nombre: 'Cámara 4K', precio: 749.99, emoji: '📷' }
  ];
}
