import { Component, OnInit } from '@angular/core';
import { IProduct } from '../../core/models/product.model';
import { environment } from '../../../environments/environment';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ProductService } from '../../core/services/product.service';
import { RelatedProduct } from "./related-product/related-product";

@Component({
  selector: 'app-product-details',
  imports: [RelatedProduct],
  templateUrl: './product-details.html',
  styleUrl: './product-details.css',
})
export class ProductDetails implements OnInit {
  constructor(private _productService:ProductService,private _activeRoute: ActivatedRoute){}
  product!:IProduct;
  slug!:string | null;
  staticURL = environment.staticFilesURL;
  relatedProducts!:IProduct[];

ngOnInit(): void {
  this._activeRoute.paramMap.subscribe(params => {
    const slug = params.get('slug');
    if (slug) {
      this.loadProduct(slug);
        // this._productService.getRelatedProducts(slug);
    }
  });
}
loadProduct(slug: string) {
    this._productService.getProductBySlug(slug).subscribe({
      next: res => {
        this.product = res.data;
        this.loadRelatedProducts(slug);
      },
       error: err => {
      console.error('Error loading product:', err);
    }
    });
  }

loadRelatedProducts(currentSlug: string){
  console.log("Current product slug:", this.product.slug);
  if (!this.product || !this.product.slug) return;

  this._productService.getRelatedProducts(currentSlug).subscribe({
    next: res => {
      this.relatedProducts = res.data;
    },
    error: err => {
      console.error('Error loading related products:', err);
    }
  });
}
    // this.slug =  this._activeRoute.snapshot.paramMap.get('slug');
    //   if(this.slug){

    // this._productService.getProductBySlug(this.slug).subscribe(res=>{
    // this.product=res.data




  // this._productService.getRelatedProducts(this.slug).subscribe(res=>{
  //   this.relatedProducts= res.data;
  // })


// this.product= this._activeRoute.snapshot.data['product'].data
// console.log(this._activeRoute.snapshot.data['product']);


  getStarsArray(rating: number) {
  return Array(5).fill(0).map((_, i) => i < rating);
}


}
