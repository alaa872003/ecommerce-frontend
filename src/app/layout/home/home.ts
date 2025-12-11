import { Component } from '@angular/core';
import { Hero } from "./hero/hero";
import { RecentProduct } from "./recent-product/recent-product";
import { RouterOutlet } from "@angular/router";
import { Catrgories } from "./catrgories/catrgories";
import { BestsellerProducts } from "./bestseller-products/bestseller-products";

@Component({
  selector: 'app-home',
  imports: [Hero, RecentProduct, Catrgories, BestsellerProducts],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {

}
