import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Product } from './product.model';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private products: Product[] = [];
  private productsSubject = new BehaviorSubject<Product[]>(this.products);
  private idCounter = 1;

  getProducts() {
    return this.productsSubject.asObservable();
  }

  addProduct(product: Omit<Product, 'id'>) {
    const newProduct: Product = { id: this.idCounter++, ...product };
    this.products.push(newProduct);
    this.productsSubject.next(this.products);
  }

  updateProduct(updated: Product) {
    const index = this.products.findIndex(p => p.id === updated.id);
    if (index !== -1) {
      this.products[index] = updated;
      this.productsSubject.next(this.products);
    }
  }

  deleteProduct(id: number) {
    this.products = this.products.filter(p => p.id !== id);
    this.productsSubject.next(this.products);
  }
}
