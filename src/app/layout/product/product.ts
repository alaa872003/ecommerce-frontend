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

  getImageUrl(imgURL: string) {
    if (!imgURL) return '';
    if (imgURL.startsWith('http')) return imgURL;
    if (imgURL.startsWith('/')) return imgURL;
    if (imgURL.startsWith('img/')) return '/' + imgURL;
    return `${this.staticURL}/${imgURL}`;
  }

  getStarsArray(rating: number) {
    return Array(5).fill(0).map((_, i) => i < rating);
  }

  addToCart(product: IProduct) {
  const userId = this._authService.getUserIdFromToken() || 'guest';

  const item: ICartItem = {
    product: {
      _id: product._id,
      name: product.name,
      price: product.price,
      imgURL: product.imgURL,
    },
    quantity: 1,
  };

  this._cartService.addToCart(userId, [item]).subscribe({
    next: res => {
      console.log('Item added to cart:', res.data);
    },
    error: err => console.error(err),
  });
}

}
