import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ICart, ICartItem } from '../models/cart.model';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  getCart(userId: string) {
    throw new Error('Method not implemented.');
  }
  private baseUrl = `${environment.apiURL}/cart`;
  constructor(private http: HttpClient) {}

  getUserCart(userId: string): Observable<{ message: string; data: ICart }> {
    return this.http.get<{ message: string; data: ICart }>(`${this.baseUrl}/${userId}`);
  }

addToCart(userId: string, items: ICartItem[]): Observable<{ message: string; data: ICart }> {
  return this.http.post<{ message: string; data: ICart }>(this.baseUrl, { userId, items });
}

  increaseQuantity(userId: string, productId: string): Observable<{ message: string; data: ICart }> {
    return this.http.put<{ message: string; data: ICart }>(`${this.baseUrl}/increase`, { userId, productId });
  }

  decreaseQuantity(userId: string, productId: string): Observable<{ message: string; data: ICart }> {
    return this.http.put<{ message: string; data: ICart }>(`${this.baseUrl}/decrease`, { userId, productId });
  }

  deleteItem(userId: string, productId: string): Observable<{ message: string; data: ICart }> {
    return this.http.delete<{ message: string; data: ICart }>(this.baseUrl, { body: { userId, productId } });
  }

  clearCart(userId: string): Observable<{ message: string; data: ICart }> {
    return this.http.delete<{ message: string; data: ICart }>(`${this.baseUrl}/clear/${userId}`);
  }
}
