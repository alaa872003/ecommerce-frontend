import { Component, Input } from '@angular/core';
import { IProduct } from '../../../core/models/product.model';
import { environment } from '../../../../environments/environment';
import { Product } from "../../product/product";

@Component({
  selector: 'app-shop-products',
  imports: [Product],
  templateUrl: './shop-products.html',
  styleUrl: './shop-products.css',
})
export class ShopProducts {
    @Input() products: IProduct[] = [];
    staticURL = environment.staticFilesURL;
}
