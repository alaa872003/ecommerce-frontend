
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { ICartItem, ICartResponse} from '../models/cart.model';

@Injectable({
  providedIn: 'root',
})
export class CartService {
  private apiURL = environment.apiURL + '/cart';

  constructor(private _http: HttpClient) {}

  addToCart(userId: string, items: Array<ICartItem>): Observable<ICartResponse> {const requestData = {userId: userId,items: items};
    return this._http.post<ICartResponse>(`${this.apiURL}`, requestData);
  }

  deleteCartItem(userId: string, productId: string): Observable<ICartResponse> {const requestData = {userId: userId,productId: productId};
    return this._http.delete<ICartResponse>(`${this.apiURL}`, { body: requestData });
  }


  increaseQuantity(userId: string, productId: string): Observable<ICartResponse> {
    const requestData = {userId: userId,productId: productId};
    return this._http.put<ICartResponse>(`${this.apiURL}/increase`, requestData);
  }

  decreaseQuantity(userId: string, productId: string): Observable<ICartResponse> {
    const requestData = {
      userId: userId,
      productId: productId
    };
    return this._http.put<ICartResponse>(`${this.apiURL}/decrease`, requestData);
  }

  clearCart(userId: string): Observable<ICartResponse> {
    return this._http.delete<ICartResponse>(`${this.apiURL}/clear/${userId}`);
  }

  getUserCart(userId: string): Observable<ICartResponse> {
    return this._http.get<ICartResponse>(`${this.apiURL}/${userId}`);
  }
}
