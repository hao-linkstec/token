// src/app/app.component.ts
import { Component } from '@angular/core';
import { TokenComponent } from './token/token.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [TokenComponent],  // Standalone コンポーネントをインポート
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'トークン決済テストアプリ';
}
