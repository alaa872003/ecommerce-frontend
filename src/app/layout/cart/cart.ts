import { Component, OnInit } from '@angular/core';
import { CartService } from '../../core/services/cart.service';
import { AuthService } from '../../core/services/auth.service';
import { ICart, ICartItem } from '../../core/models/cart.model';
import { CommonModule } from '@angular/common';
import { OrderService } from '../../core/services/order.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-cart',
  imports: [CommonModule],
  templateUrl: 'cart.html',
  styleUrls: ['cart.css']
})
export class CartComponent implements OnInit {
  cart: ICart = { _id: '', user: '', items: [], totalPrice: 0 };
  userId: string = 'guest';

  constructor(
    private cartService: CartService,
    private authService: AuthService,
    private orderService: OrderService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.userId = this.authService.getUserIdFromToken() || 'guest';
    this.loadCart();
  }

  loadCart(): void {
    this.cartService.getUserCart(this.userId).subscribe({
      next: res => {
        this.cart = res.data || { _id: this.userId, user: this.userId, items: [], totalPrice: 0 };
      },
      error: err => {
        console.error(err);
        this.cart = { _id: this.userId, user: this.userId, items: [], totalPrice: 0 };
      }
    });
  }

  increase(item: ICartItem): void {
    const productId = typeof item.product === 'string' ? item.product : item.product._id;
    if (!this.userId) return;
    this.cartService.increaseQuantity(this.userId, productId).subscribe({
      next: () => this.loadCart(),
      error: err => console.error(err)
    });
  }

  decrease(item: ICartItem): void {
    const productId = typeof item.product === 'string' ? item.product : item.product._id;
    if (!this.userId) return;
    this.cartService.decreaseQuantity(this.userId, productId).subscribe({
      next: () => this.loadCart(),
      error: err => console.error(err)
    });
  }

  delete(item: ICartItem): void {
    const productId = typeof item.product === 'string' ? item.product : item.product._id;
    if (!this.userId) return;
    this.cartService.deleteItem(this.userId, productId).subscribe({
      next: () => this.loadCart(),
      error: err => console.error(err)
    });
  }

  clearCart(): void {
    if (!this.userId) return;
    this.cartService.clearCart(this.userId).subscribe({
      next: () => this.loadCart(),
      error: err => console.error(err)
    });
  }

  getProductName(item: ICartItem): string {
    if (!item.product) return '';
    return typeof item.product === 'object' && item.product?.name
      ? item.product.name
      : item.product as string;
  }

  getProductImage(item: ICartItem): string {
    if (typeof item.product === 'object' && item.product.imgURL) {
      return item.product.imgURL.startsWith('http') ? item.product.imgURL : '/' + item.product.imgURL;
    }
    return '';
  }

  getItemPrice(item: ICartItem): number {
    if (typeof item.product === 'object') {
      return item.product.price;
    }
    return 0;
  }

  getItemSubtotal(item: ICartItem): number {
    return item.subTotalPrice ?? this.getItemPrice(item) * item.quantity;
  }

  trackByItemId(index: number, item: ICartItem): string {
    return typeof item.product === 'object' && item.product?._id
      ? item.product._id
      : item.product as string;
  }

  checkout(): void {
    this.orderService.createOrder(this.userId).subscribe({
      next: () => {
        this.cartService.clearCart(this.userId).subscribe({
          next: () => {
            this.router.navigate(['/order']);
          },
          error: err => console.error(err)
        });
      },
      error: err => console.error(err)
    });
  }
}
