import { Injectable } from '@angular/core';
import { IOrder, IOrdersResponse, ICreateOrderResponse } from '../models/order.model';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class OrderService {
  private getStorageKey(userId: string): string {
    return `orders-${userId}`;
  }

  private getStoredOrders(userId: string): IOrder[] {
    const stored = localStorage.getItem(this.getStorageKey(userId));
    if (!stored) return [];

    try {
      return JSON.parse(stored) as IOrder[];
    } catch {
      return [];
    }
  }

  private saveOrders(userId: string, orders: IOrder[]): void {
    localStorage.setItem(this.getStorageKey(userId), JSON.stringify(orders));
  }

  createOrder(userId: string, address?: { fullAddress: string }): Observable<ICreateOrderResponse> {
    const cart = JSON.parse(localStorage.getItem(`cart-${userId}`) || '{"items":[],"totalPrice":0}') as {
      items?: Array<{ product: any; quantity: number; subTotalPrice?: number }>;
      totalPrice?: number;
    };

    const items = (cart.items || []).map((item) => ({
      product: item.product,
      quantity: item.quantity,
      productPrice: typeof item.product === 'object' && item.product?.price ? item.product.price : 0,
      subTotalPrice: item.subTotalPrice ?? ((typeof item.product === 'object' && item.product?.price ? item.product.price : 0) * item.quantity),
    }));

    const order: IOrder = {
      _id: `order-${Date.now()}`,
      user: { _id: userId, name: 'Guest User', email: '', role: 'client', createdAt: new Date(), updatedAt: new Date() } as any,
      items,
      totalPrice: cart.totalPrice ?? 0,
      status: 'pending',
      isViewed: false,
      orderedAt: new Date(),
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    const orders = this.getStoredOrders(userId);
    orders.unshift(order);
    this.saveOrders(userId, orders);

    return of({ message: 'success', data: order });
  }

  getClientOrders(userId: string): Observable<IOrdersResponse> {
    return of({ message: 'success', data: this.getStoredOrders(userId) });
  }

  getAllOrders(): Observable<IOrdersResponse> {
    const allOrders: IOrder[] = [];
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key?.startsWith('orders-')) {
        const stored = localStorage.getItem(key);
        if (stored) {
          try {
            allOrders.push(...JSON.parse(stored) as IOrder[]);
          } catch {
            // ignore invalid storage
          }
        }
      }
    }
    return of({ message: 'success', data: allOrders });
  }

  getNewOrders(): Observable<IOrdersResponse> {
    return of({ message: 'success', data: this.getStoredOrders('guest').filter(order => order.status === 'pending') });
  }

  cancelOrderByClient(orderId: string): Observable<ICreateOrderResponse> {
    const allOrders = this.getStoredOrders('guest');
    const order = allOrders.find(item => item._id === orderId);
    if (order) {
      order.status = 'cancelledByClient';
      order.updatedAt = new Date();
      this.saveOrders('guest', allOrders);
      return of({ message: 'success', data: order });
    }
    return of({ message: 'success', data: { _id: orderId, user: {} as any, items: [], totalPrice: 0, status: 'pending', isViewed: false, orderedAt: new Date() } as IOrder });
  }

  cancelOrderByAdmin(orderId: string): Observable<ICreateOrderResponse> {
    return of({ message: 'success', data: { _id: orderId, user: {} as any, items: [], totalPrice: 0, status: 'pending', isViewed: false, orderedAt: new Date() } as IOrder });
  }

  updateStatus(orderId: string, newStatus: IOrder['status']) {
    return of({ message: 'success', data: { _id: orderId, user: {} as any, items: [], totalPrice: 0, status: newStatus, isViewed: false, orderedAt: new Date() } as IOrder });
  }
}
