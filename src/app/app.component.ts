// src/app/app.component.ts
import { Component } from '@angular/core';
import { ProductListComponent } from './product/product-list/product-list.component';
import { ProductFormComponent } from './product/product-form/product-form.component';
import { TokenComponent } from './token/token.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ProductListComponent, ProductFormComponent,Token],  // Standalone コンポーネントをインポート
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = '商品管理アプリ';
}
