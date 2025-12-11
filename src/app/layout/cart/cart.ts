import { Component, OnInit } from '@angular/core';
import { CartService } from '../../core/services/cart.service';
import { AuthService } from '../../core/services/auth.service';
import { ICart, ICartItem } from '../../core/models/cart.model';
import { CommonModule } from '@angular/common';
import { OrderService } from '../../core/services/order.service';

@Component({
  selector: 'app-cart',
  imports: [CommonModule],
  templateUrl: 'cart.html',
  styleUrls: ['cart.css']
})
export class CartComponent implements OnInit {
  cart: ICart = { _id: '', user: '', items: [], totalPrice: 0 };
  userId: string | null = null;

  constructor(private cartService: CartService, private authService: AuthService,private orderService: OrderService) {}

  ngOnInit(): void {
    this.userId = this.authService.getUserIdFromToken();
    if (this.userId) {
      this.loadCart();
    }
  }

  loadCart(): void {
    if (!this.userId) return;
    this.cartService.getUserCart(this.userId).subscribe({
      next: res => {
        // تأكد إن كل العناصر مملوءة
        this.cart = res.data || { _id: '', user: this.userId!, items: [], totalPrice: 0 };
      },
      error: err => {
        console.error(err);
        this.cart = { _id: '', user: this.userId!, items: [], totalPrice: 0 };
      }
    });
  }

  addItem(product: { _id: string; name: string; price: number }, quantity: number = 1): void {
    if (!this.userId) return;
    const cartItem: ICartItem = { product: product._id, quantity };
    this.cartService.addToCart(this.userId, [cartItem]).subscribe({
      next: res => {
        // بعد الإضافة نعمل reload للكارت
        this.loadCart();
      },
      error: err => console.error(err)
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

  trackByItemId(index: number, item: ICartItem): string {
    return typeof item.product === 'object' && item.product?._id
      ? item.product._id
      : item.product as string;
  }

  checkout(): void {
  if (!this.userId) return;
  this.orderService.createOrder(this.userId).subscribe({
    next: res => {
      console.log('Order created:', res.data);
      this.loadCart(); // إعادة تحميل الكارت بعد مسحه
      alert('Order created successfully!');
    },
    error: err => console.error(err)
  });
}

}
