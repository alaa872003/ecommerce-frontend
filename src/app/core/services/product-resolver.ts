import { ActivatedRouteSnapshot, MaybeAsync, RedirectCommand, Resolve, ResolveFn, Router, RouterStateSnapshot } from '@angular/router';
import { IProductResponse } from '../models/product.model';
import { ProductService } from './product.service';
import { catchError, of } from 'rxjs';
import { Injectable } from '@angular/core';

// export const productResolverResolver: ResolveFn<boolean> = (route, state) => {
//   return true;
// };
@Injectable({
  providedIn: 'root'
})

export class ProductResolverService implements Resolve<IProductResponse | null>{
constructor(private _router:Router, private _productService:ProductService){}
  resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): MaybeAsync<IProductResponse | RedirectCommand | null> {
    const slug = route.paramMap.get('slug');
    if(!slug){
this._router.navigate(['/products']);
return of(null)
    }
    alert('')
return this._productService.getProductBySlug(slug).pipe(
  catchError(err=>{
    this._router.navigate(['/products']);
return of(null)
  })
)

  }

}
