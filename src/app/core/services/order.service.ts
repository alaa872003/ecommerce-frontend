import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { IOrder, IOrdersResponse, ICreateOrderResponse } from '../models/order.model';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class OrderService {
  private apiURL = environment.apiURL + '/order';

  constructor(private http: HttpClient) {}

  createOrder(userId: string, address?: { fullAddress: string }): Observable<ICreateOrderResponse> {
    return this.http.post<ICreateOrderResponse>(this.apiURL, { user: userId, address });
  }

  getClientOrders(userId: string): Observable<IOrdersResponse> {
    return this.http.get<IOrdersResponse>(`${this.apiURL}/${userId}`);
  }

  getAllOrders(): Observable<IOrdersResponse> {
    return this.http.get<IOrdersResponse>(`${this.apiURL}/all`);
  }

  getNewOrders(): Observable<IOrdersResponse> {
    return this.http.get<IOrdersResponse>(`${this.apiURL}/new`);
  }

  cancelOrderByClient(orderId: string): Observable<ICreateOrderResponse> {
    return this.http.put<ICreateOrderResponse>(`${this.apiURL}/cancelClient/${orderId}`, {});
  }

  cancelOrderByAdmin(orderId: string): Observable<ICreateOrderResponse> {
    return this.http.put<ICreateOrderResponse>(`${this.apiURL}/cancelAdmin/${orderId}`, {});
  }

  // updateStatus(orderId: string, newStatus: string): Observable<ICreateOrderResponse> {
  //   return this.http.put<ICreateOrderResponse>(`${this.apiURL}/${orderId}`, { newStatus });
  // }
  updateStatus(orderId: string, newStatus: IOrder['status']) {
  return this.http.put<{message:string, data:IOrder}>(`${this.apiURL}/orders/${orderId}`, { newStatus });
}
}
