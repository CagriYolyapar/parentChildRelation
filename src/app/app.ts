import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Product } from './Models/Product';
import { ProductList } from './myComponents/product-list/product-list';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, CommonModule, ProductList],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('parentChildRelation');
  /*Burası bizim Parent modülümüz..Burada bir ürün listesi olacak...Ve amacımız child component'i cagırdıgımız zaman bu listeyi oraya göndermek.. Modern state yönetimi icin signal kullanmanız en saglıklısıdır */

  products = signal<Product[]>([
    { id: 1, name: 'Mouse', price: 250 },
    { id: 2, name: 'Klavye', price: 600 },
    { id: 3, name: 'Monitor', price: 3200 },
    { id: 4, name: 'Laptop', price: 18000 },
    { id: 5, name: 'Headset', price: 19000 },
  ]);
}
