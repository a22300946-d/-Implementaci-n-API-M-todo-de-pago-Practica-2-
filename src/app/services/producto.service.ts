import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map, Observable } from 'rxjs';
import { Product } from '../models/producto.model';

@Injectable({
  providedIn: 'root'
})
export class ProductsService {

  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:3000/api/productos';

 getAll(): Observable<Product[]> {
  return this.http.get<any[]>(this.apiUrl).pipe(
    map(data => data.map(p => ({
      id: p.id,
      name: p.nombre,
      price: Number(p.precio),
      imageUrl: p.imagen,
      category: p.categoria,
      description: p.descripcion,
      inStock: p.disponible == 1
    })))
  );
}
}