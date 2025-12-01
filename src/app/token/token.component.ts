import { Component } from '@angular/core';

@Component({
  selector: 'app-token',
  imports: [],
  templateUrl: './token.component.html',
  styleUrl: './token.component.css'
})
export class TokenComponent {
  ngAfterViewInit() {
    let tokenpstJsUrl = 'https://stg-static.smbc-gp.co.jp/payment/js/mp-token.js';

    const script = document.createElement('script');
    script.src = tokenpstJsUrl;
    document.body.appendChild(script);
  }

  async onClick() {
    Multipayment.init('tshop00000001');

    const cardDetails = {
      cardno: '4111111111111111', // カード番号
      expire: '201501', // カード有効期限
      securitycode: '111', // セキュリティコード
      holdername: 'SOME HOLDER', // カード名義人
      tokennumber: '5', // MPクレカトークン発行数
    };

    // コールバックをPromiseでラップしてawaitで待機
    let getTokenResult = await this.getMultipaymentToken(cardDetails);

    // トークン取得後の処理
    if (getTokenResult.resultCode !== '000') {
      window.alert('購入処理中にエラーが発生しました');
    } else {
      let token = getTokenResult.tokenObject.token;
      if (token === undefined) {
        window.alert(undefined);
      } else if (token && token.length > 0) {
        window.alert(token);
      } else {
        window.alert(null);
      }
    }
  }

  // Multipayment.getTokenをPromiseでラップする
  getMultipaymentToken(cardDetails: any): Promise<any> {
    return new Promise((resolve, reject) => {
      Multipayment.getToken(cardDetails, (result: any) => {
        // callback関数
        resolve(result);
      });
    });
  }
}
