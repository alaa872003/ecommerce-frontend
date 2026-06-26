import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { Observable, of } from 'rxjs';
import { IProduct, IProductResponse, IProductsResponse } from '../models/product.model';
import { MOCK_PRODUCTS } from '../mock/products.mock';

@Injectable({
  providedIn: 'root',
})
export class ProductService {
    constructor(private _http:HttpClient){}
apiURL = environment.apiURL + '/product';

  getAllProducts():Observable<IProductsResponse>{
    return of({ message: 'success', data: MOCK_PRODUCTS });
  }

  getProductBySlug(slug:string):Observable<IProductResponse>{
    const product = MOCK_PRODUCTS.find(item => item.slug === slug);
    return of({ message: 'success', data: product as IProduct });
  }

  getBestsellerProducts():Observable<IProductsResponse>{
      const bestsellers = [...MOCK_PRODUCTS]
        .sort((a,b) => b.rating - a.rating)
        .slice(0, 4);
      return of({ message: 'success', data: bestsellers });
  }
  getRecentProducts():Observable<IProductsResponse>{
      const recent = MOCK_PRODUCTS.slice(-4);
      return of({ message: 'success', data: recent });
  }
  getRelatedProducts(slug:string):Observable<IProductsResponse>{
      const product = MOCK_PRODUCTS.find(item => item.slug === slug);
      if (!product) {
        return of({ message: 'success', data: [] });
      }
      const related = MOCK_PRODUCTS.filter(item => item.slug !== slug && item.categorySlug?.slug === product.categorySlug?.slug).slice(0, 4);
      return of({ message: 'success', data: related });
  }

  addProduct(product:FormData):Observable<IProduct>{
    return this._http.post<IProduct>(this.apiURL,product);
  }
  editProduct(slug:string,product:FormData):Observable<IProduct>{
    return this._http.put<IProduct>(`${this.apiURL}/${slug}`,product);
  }
  deleteProduct(slug:string):Observable<IProduct>{
    return this._http.delete<IProduct>(`${this.apiURL}/${slug}`);
  }

}

