import { AfterViewInit, Component, ElementRef, ViewChild, inject } from '@angular/core';
import { CarritoService } from '../../services/carrito.servise';
import { PaypalService } from '../../services/paypal.service';
import { firstValueFrom } from 'rxjs';
import { RouterLink } from '@angular/router';

declare const paypal: any;

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './checkout.component.html',
  styleUrls: ['./checkout.component.css'],

})
export class CheckoutComponent implements AfterViewInit {

  @ViewChild('paypalButtonContainer')
  paypalButtonContainer!: ElementRef;

  private carritoService = inject(CarritoService);
  private paypalService = inject(PaypalService);

  // 🔥 ESTO ARREGLA TU ERROR
  carrito = this.carritoService.productos;
total = () => this.carritoService.total();
  mensaje = '';

ngAfterViewInit() {
  setTimeout(() => {
    this.renderPaypal();
  }, 500);
}

  renderPaypal() {

    paypal.Buttons({

      createOrder: async () => {
  const res = await firstValueFrom(
    this.paypalService.crearOrden({

      items: this.carrito().map(p => ({
  id: p.id, // 🔥 obligatorio
  nombre: p.name,
  precio: Number(p.price),
  cantidad: p.cantidad || 1
})),

      total: Number(this.total())  // 🔥 importante
    })
  );

  return res.id;
},

      onApprove: async (data: any) => {
  await firstValueFrom(
    this.paypalService.capturarOrden(data.orderID)
  );

  this.mensaje = 'Pago exitoso';

  this.carritoService.exportarXML();

  this.carritoService.vaciar();

  setTimeout(() => {
    window.location.href = '/';
  }, 1000);
}

    }).render(this.paypalButtonContainer.nativeElement);
  }
}