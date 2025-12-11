import { Component, Input, input, OnChanges, OnInit, SimpleChange, SimpleChanges } from '@angular/core';
import { Product } from "../../product/product";
import { IProduct } from '../../../core/models/product.model';
import { environment } from '../../../../environments/environment';
import { ProductService } from '../../../core/services/product.service';

@Component({
  selector: 'app-related-product',
  imports: [Product],
  templateUrl: './related-product.html',
  styleUrl: './related-product.css',
})

export class RelatedProduct implements OnChanges{
    products!:IProduct[];
   @Input() slug!:string;
    staticURL = environment.staticFilesURL;
  constructor(private _productService:ProductService){}
   ngOnChanges(changes:SimpleChanges) {
    if (changes['slug'] && this.slug) {
     this._productService.getRelatedProducts(this.slug).subscribe(
      {
       next:res=>{
              console.log("Related:", res.data);

        this.products = res.data;
       }
      }
     )

    }}
}
