import { Injectable, signal } from '@angular/core';
import { Product } from '../models/producto.model';

@Injectable({ providedIn: 'root' })
export class CarritoService {

  private productosSignal = signal<Product[]>([]);

  productos = this.productosSignal.asReadonly();

  agregar(producto: Product) {
  this.productosSignal.update(lista => {

    const existente = lista.find(p => p.id === producto.id);

    if (existente) {
      return lista.map(p =>
        p.id === producto.id
          ? { ...p, cantidad: (p.cantidad || 1) + 1 }
          : p
      );
    }

    return [...lista, { ...producto, cantidad: 1 }];
  });
}


  quitar(id: number) {
  this.productosSignal.update(lista => {

    return lista
      .map(p => {
        if (p.id === id) {
          const nuevaCantidad = (p.cantidad || 1) - 1;
          return nuevaCantidad > 0 ? { ...p, cantidad: nuevaCantidad } : null;
        }
        return p;
      })
      .filter(p => p !== null) as Product[];

  });
}

  vaciar() {
    this.productosSignal.set([]);
  }

  total(): number {
  return this.productosSignal().reduce(
    (acc, p) => acc + (Number(p.price) * (p.cantidad || 1)),
    0
  );
}

  exportarXML() {

  const productos = this.productosSignal();
  const fecha = new Date().toISOString().split('T')[0];

  let total = 0;

  let xml = `<?xml version="1.0" encoding="UTF-8"?>\n`;
  xml += `<recibo fecha="${fecha}" moneda="MXN">\n\n`;

  xml += `  <cliente>\n`;
  xml += `    <nombre>Cliente general</nombre>\n`;
  xml += `  </cliente>\n\n`;

  xml += `  <productos>\n`;

  for (const p of productos) {
const subtotal = Number(p.price) * (p.cantidad || 1);
    total += subtotal;

    xml += `    <producto id="${p.id}">\n`;
    xml += `      <nombre>${p.name}</nombre>\n`;
    xml += `      <precio>${p.price}</precio>\n`;
    xml += `      <cantidad>${p.cantidad || 1}</cantidad>\n`;
    xml += `      <subtotal>${subtotal}</subtotal>\n`;
    xml += `    </producto>\n`;
  }

  xml += `  </productos>\n\n`;

  xml += `  <resumen>\n`;
  xml += `    <total>${total}</total>\n`;
  xml += `  </resumen>\n`;

  xml += `</recibo>`;

  const blob = new Blob([xml], { type: 'application/xml' });
  const url = URL.createObjectURL(blob);

  const a = document.createElement('a');
  a.href = url;
  a.download = `recibo_${fecha}.xml`;
  a.click();

  URL.revokeObjectURL(url);
}
}