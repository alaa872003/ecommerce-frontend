import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { Observable } from 'rxjs';
import { IProduct, IProductResponse, IProductsResponse } from '../models/product.model';

@Injectable({
  providedIn: 'root',
})
export class ProductService {
    constructor(private _http:HttpClient){}
apiURL = environment.apiURL + '/product';

  getAllProducts():Observable<IProductsResponse>{
    return this._http.get<IProductsResponse>(this.apiURL);
  }

  getProductBySlug(slug:string):Observable<IProductResponse>{
    return this._http.get<IProductResponse>(this.apiURL +'/'+ slug);
  }

  getBestsellerProducts():Observable<IProductsResponse>{
      return this._http.get<IProductsResponse>(this.apiURL+'/bestseller');
  }
  getRecentProducts():Observable<IProductsResponse>{
      return this._http.get<IProductsResponse>(this.apiURL+'/recent');
  }
  getRelatedProducts(slug:string):Observable<IProductsResponse>{

      return this._http.get<IProductsResponse>(`${this.apiURL}/related/${slug}`);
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

