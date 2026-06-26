import { Component, OnInit } from '@angular/core';
import { IProduct } from '../../core/models/product.model';
import { environment } from '../../../environments/environment';
import { ActivatedRoute } from '@angular/router';
import { ProductService } from '../../core/services/product.service';
import { RelatedProduct } from "./related-product/related-product";
import { CartService } from '../../core/services/cart.service';
import { AuthService } from '../../core/services/auth.service';
import { ICartItem } from '../../core/models/cart.model';

@Component({
  selector: 'app-product-details',
  imports: [RelatedProduct],
  templateUrl: './product-details.html',
  styleUrl: './product-details.css',
})
export class ProductDetails implements OnInit {
  constructor(
    private _productService: ProductService,
    private _activeRoute: ActivatedRoute,
    private _cartService: CartService,
    private _authService: AuthService
  ) {}

  product!: IProduct;
  slug!: string | null;
  staticURL = environment.staticFilesURL;
  relatedProducts!: IProduct[];
  quantity = 1;

  ngOnInit(): void {
    this._activeRoute.paramMap.subscribe((params) => {
      const slug = params.get('slug');
      if (slug) {
        this.loadProduct(slug);
      }
    });
  }

  loadProduct(slug: string) {
    this._productService.getProductBySlug(slug).subscribe({
      next: (res) => {
        this.product = res.data;
        this.quantity = 1;
        this.loadRelatedProducts(slug);
      },
      error: (err) => {
        console.error('Error loading product:', err);
      },
    });
  }

  loadRelatedProducts(currentSlug: string) {
    if (!this.product || !this.product.slug) return;

    this._productService.getRelatedProducts(currentSlug).subscribe({
      next: (res) => {
        this.relatedProducts = res.data;
      },
      error: (err) => {
        console.error('Error loading related products:', err);
      },
    });
  }

  getImageUrl(imgURL: string): string {
    if (!imgURL) return '';
    if (imgURL.startsWith('http://') || imgURL.startsWith('https://')) {
      return imgURL;
    }
    if (imgURL.startsWith('/')) {
      return imgURL;
    }
    if (imgURL.startsWith('img/')) {
      return `/${imgURL}`;
    }
    return `${this.staticURL}/${imgURL}`;
  }

  decreaseQuantity(): void {
    this.quantity = Math.max(1, this.quantity - 1);
  }

  increaseQuantity(): void {
    this.quantity += 1;
  }

  addToCart(): void {
    if (!this.product) return;
    const userId = this._authService.getUserIdFromToken() || 'guest';
    const item: ICartItem = {
      product: {
        _id: this.product._id,
        name: this.product.name,
        price: this.product.price,
        imgURL: this.product.imgURL,
      },
      quantity: this.quantity,
    };

    this._cartService.addToCart(userId, [item]).subscribe({
      next: (res) => {
        console.log('Product added to cart:', res.data);
      },
      error: (err) => {
        console.error('Error adding product to cart:', err);
      },
    });
  }

  getStarsArray(rating: number) {
    return Array(5).fill(0).map((_, i) => i < rating);
  }
}
