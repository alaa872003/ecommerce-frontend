import { Component, Input } from '@angular/core';
import { IProduct } from '../../core/models/product.model';
import { environment } from '../../../environments/environment';
import { RouterLink } from '@angular/router';
import { ICartItem } from '../../core/models/cart.model';
import { CartService } from '../../core/services/cart.service';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-product',
  imports: [RouterLink],
  templateUrl: './product.html',
  styleUrl: './product.css',
})
export class Product {
  staticURL = environment.staticFilesURL;

  constructor(
    private _cartService: CartService,
    private _authService: AuthService
  ) {}

  @Input() myProduct!: IProduct;

  getStarsArray(rating: number) {
    return Array(5).fill(0).map((_, i) => i < rating);
  }

  addToCart(product: IProduct) {
    const userId = this._authService.getUserIdFromToken();

    const item: ICartItem = {
      product: product,
      quantity: 1,
      subTotalPrice: product.price,
    };

    if (userId) {
      this._cartService.addToCart(userId, [{ product: product._id, quantity: 1 }])
        .subscribe({
          next: () => {
            console.log('Added to cart:', product.name);
            alert('Added to cart');
          },
          error: (err) => console.error(err),
        });
    }
  }
}
