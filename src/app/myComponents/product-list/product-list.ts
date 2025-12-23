import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Product } from '../../Models/Product';

@Component({
  selector: 'app-product-list',
  imports: [CommonModule],
  templateUrl: './product-list.html',
  styleUrl: './product-list.css',
})
export class ProductList {
  /*
   @Input : 
   Parent component bu property'ye deger atayabilir...Kısacası Parent => Child veri gönderme mekanizmasıdır..

*/

  @Input() products: Product[] = [];
}
