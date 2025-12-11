import { Component } from '@angular/core';
import { Product } from '../../product/product';
import { environment } from '../../../../environments/environment';
import { IProduct } from '../../../core/models/product.model';
import { ProductService } from '../../../core/services/product.service';

@Component({
  selector: 'app-recent-product',
  imports: [Product],
  templateUrl: './recent-product.html',
  styleUrl: './recent-product.css',
})
export class RecentProduct {

    products!:IProduct[];
      staticURL = environment.staticFilesURL;
    constructor(private _productService:ProductService){}
     ngOnInit(): void {
       this._productService.getRecentProducts().subscribe(
        {
         next:res=>{
          this.products = res.data;
         }
        }
       )

      }
}
