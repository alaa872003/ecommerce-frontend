import { Component } from '@angular/core';
import { ShopProducts } from "./shop-products/shop-products";
import { Filtering } from './filtering/filtering';

@Component({
  selector: 'app-shop',
  imports: [ShopProducts,Filtering],
  templateUrl: './shop.html',
  styleUrl: './shop.css',
})
export class Shop {

}
