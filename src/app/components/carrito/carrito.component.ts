import { 
  Component, 
  computed
} from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { CurrencyPipe } from '@angular/common';
import { CarritoService } from '../../services/carrito.servise';
import { Product } from '../../models/producto.model';
import { Signal } from '@angular/core';
  
@Component({
  selector: 'app-carrito',
  standalone: true,
  imports: [CurrencyPipe, RouterLink],
  templateUrl: './carrito.component.html',
  styleUrls: ['./carrito.component.css'],
})
export class CarritoComponent {

  carrito: Signal<Product[]>;
  total = computed(() => this.carritoService.total());

  constructor(
    private carritoService: CarritoService,
    private router: Router
  ) {
    this.carrito = this.carritoService.productos;
  }

  // 🔥 SOLO navegación al checkout
  irCheckout() {
    this.router.navigate(['/checkout']);
  }

  quitar(id: number) {
    this.carritoService.quitar(id);
  }

  vaciar() {
    this.carritoService.vaciar();
  }

  exportarXML() {
    this.carritoService.exportarXML();
  }
}