import { Component, OnInit } from '@angular/core';
import { IProduct } from '../../../core/models/product.model';
import { environment } from '../../../../environments/environment';
import { ProductService } from '../../../core/services/product.service';
import { Product } from "../../product/product";

@Component({
  selector: 'app-shop-products',
  imports: [Product],
  templateUrl: './shop-products.html',
  styleUrl: './shop-products.css',
})
export class ShopProducts implements OnInit{
    products!:IProduct[];
      staticURL = environment.staticFilesURL;
    constructor(private _productService:ProductService){}
     ngOnInit(): void {
       this._productService.getAllProducts().subscribe(
        {
         next:res=>{
          this.products = res.data;
         }
        }
       )

      }
}
