import { Component } from '@angular/core';
import { ICart, ICartItem } from '../../core/models/cart.model';
import { CartService } from '../../core/services/cart.service';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-cart',
  imports: [CommonModule],
  templateUrl: './cart.html',
  styleUrls: ['./cart.css'],
})
export class Cart {
  cart!: ICart;
  userId!: string;

  constructor(
    private _cartService: CartService,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    this.checkUser();
    this.loadCart();
  }

  checkUser(): void {
    this.userId = this.authService.getUserIdFromToken();
    if (!this.userId) {
      console.error('User not logged in!');
      return;
    }
  }

  loadCart(): void {
    if (!this.userId) return;

    this._cartService.getUserCart(this.userId).subscribe({
      next: (res) => {
        this.cart = res.data;
        console.log('Cart loaded:', this.cart);

        // نضيف productName لكل item
        this.cart.items.forEach(item => {
          item['productName'] = typeof item.product === 'string' ? item.product : item.product.name;
        });
      },
      error: (err) => console.error(err),
    });
  }

  private getProductIdFromItem(item: ICartItem): string {
    return typeof item.product === 'string' ? item.product : (item.product as any)._id;
  }

  increaseQuantity(item: ICartItem): void {
    const productId = this.getProductIdFromItem(item);

    this._cartService.increaseQuantity(this.userId, productId).subscribe({
      next: () => this.loadCart(),
      error: (err) => console.error(err),
    });
  }

  decreaseQuantity(item: ICartItem): void {
    const productId = this.getProductIdFromItem(item);

    this._cartService.decreaseQuantity(this.userId, productId).subscribe({
      next: () => this.loadCart(),
      error: (err) => console.error(err),
    });
  }

  deleteItem(item: ICartItem): void {
    const productId = this.getProductIdFromItem(item);

    this._cartService.deleteCartItem(this.userId, productId).subscribe({
      next: () => this.loadCart(),
      error: (err) => console.error(err),
    });
  }

  addToCart(product: any, quantity: number = 1): void {
    const productId = product._id;
    this._cartService.addToCart(this.userId, [{ product: productId, quantity }])
      .subscribe({
        next: () => this.loadCart(),
        error: (err) => console.error(err),
      });
  }
}
