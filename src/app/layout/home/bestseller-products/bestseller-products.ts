import { Component, OnInit } from '@angular/core';
import { Product } from "../../product/product";
import { IProduct } from '../../../core/models/product.model';
import { environment } from '../../../../environments/environment';
import { ProductService } from '../../../core/services/product.service';

@Component({
  selector: 'app-bestseller-products',
  imports: [Product],
  templateUrl: './bestseller-products.html',
  styleUrl: './bestseller-products.css',
})
export class BestsellerProducts implements OnInit{
    products!:IProduct[];
    staticURL = environment.staticFilesURL;
  constructor(private _productService:ProductService){}
   ngOnInit(): void {
     this._productService.getBestsellerProducts().subscribe(
      {
       next:res=>{
        this.products = res.data;
       }
      }
     )

    }
}
