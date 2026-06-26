import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { ICart, ICartItem } from '../models/cart.model';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  constructor() {}

  private getStorageKey(userId: string): string {
    return `cart-${userId}`;
  }

  private createEmptyCart(userId: string): ICart {
    return { _id: userId, user: userId, items: [], totalPrice: 0 };
  }

  private loadCart(userId: string): ICart {
    const stored = localStorage.getItem(this.getStorageKey(userId));
    if (!stored) {
      return this.createEmptyCart(userId);
    }

    try {
      const cart = JSON.parse(stored) as ICart;
      return this.calculateTotals(cart);
    } catch {
      return this.createEmptyCart(userId);
    }
  }

  private saveCart(cart: ICart): ICart {
    const normalized = this.calculateTotals(cart);
    localStorage.setItem(this.getStorageKey(cart.user), JSON.stringify(normalized));
    return normalized;
  }

  private getProductId(product: ICartItem['product']): string {
    return typeof product === 'string' ? product : product._id;
  }

  private getProductPrice(product: ICartItem['product']): number {
    return typeof product === 'string' ? 0 : product.price;
  }

  private calculateTotals(cart: ICart): ICart {
    const items = cart.items.map(item => ({
      ...item,
      subTotalPrice: this.getProductPrice(item.product) * item.quantity,
    }));

    const totalPrice = items.reduce((sum, item) => sum + (item.subTotalPrice ?? 0), 0);

    return {
      ...cart,
      items,
      totalPrice,
    };
  }

  private findExistingItem(cart: ICart, productId: string): ICartItem | undefined {
    return cart.items.find(item => this.getProductId(item.product) === productId);
  }

  getUserCart(userId: string): Observable<{ message: string; data: ICart }> {
    const cart = this.loadCart(userId);
    return of({ message: 'success', data: cart });
  }

  addToCart(userId: string, items: ICartItem[]): Observable<{ message: string; data: ICart }> {
    const cart = this.loadCart(userId);

    for (const item of items) {
      const productId = this.getProductId(item.product);
      const existing = this.findExistingItem(cart, productId);
      if (existing) {
        existing.quantity += item.quantity;
      } else {
        cart.items.push({ ...item });
      }
    }

    return of({ message: 'success', data: this.saveCart(cart) });
  }

  increaseQuantity(userId: string, productId: string): Observable<{ message: string; data: ICart }> {
    const cart = this.loadCart(userId);
    const item = this.findExistingItem(cart, productId);
    if (item) {
      item.quantity += 1;
    }
    return of({ message: 'success', data: this.saveCart(cart) });
  }

  decreaseQuantity(userId: string, productId: string): Observable<{ message: string; data: ICart }> {
    const cart = this.loadCart(userId);
    const item = this.findExistingItem(cart, productId);
    if (item) {
      item.quantity = Math.max(0, item.quantity - 1);
      if (item.quantity === 0) {
        cart.items = cart.items.filter(i => this.getProductId(i.product) !== productId);
      }
    }
    return of({ message: 'success', data: this.saveCart(cart) });
  }

  deleteItem(userId: string, productId: string): Observable<{ message: string; data: ICart }> {
    const cart = this.loadCart(userId);
    cart.items = cart.items.filter(item => this.getProductId(item.product) !== productId);
    return of({ message: 'success', data: this.saveCart(cart) });
  }

  clearCart(userId: string): Observable<{ message: string; data: ICart }> {
    const cart = this.createEmptyCart(userId);
    return of({ message: 'success', data: this.saveCart(cart) });
  }
}
