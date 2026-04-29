import { Component, Input } from '@angular/core';
import { Product } from '../../models/producto.model';
import { CarritoService } from '../../services/carrito.servise';

@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [],
  templateUrl: './product-card.html',
  styleUrls: ['./product-card.css']
})
export class ProductCardComponent {

  @Input({ required: true }) product!: Product;

  constructor(private carritoService: CarritoService) {}

  agregarAlCarrito() {
    this.carritoService.agregar(this.product);
    console.log('Producto agregado:', this.product.name);
  }
}