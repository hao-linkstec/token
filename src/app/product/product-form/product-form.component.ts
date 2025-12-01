import { Component, inject } from '@angular/core';
import { ProductService } from '../product.service';
import { CommonModule } from '@angular/common';
import { Product } from '../product.model';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-product-form',
  standalone: true,
  imports: [CommonModule, FormsModule],  // FormsModuleをインポートしてフォームを利用
  templateUrl: './product-form.component.html',
  styleUrls: ['./product-form.component.css']
})
export class ProductFormComponent {
  private productService = inject(ProductService);  // DI
  form: Partial<Product> = { name: '', price: 0 };

  submit() {
    if (this.form.id) {
      this.productService.updateProduct(this.form as Product);
    } else {
      this.productService.addProduct(this.form as Omit<Product, 'id'>);
    }
    this.resetForm();
  }

  resetForm() {
    this.form = { name: '', price: 0 };
  }
}
