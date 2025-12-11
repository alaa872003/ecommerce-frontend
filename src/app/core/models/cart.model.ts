
import { IProduct } from './product.model';
import { IUser } from './user.model';

export interface ICartItem {
  product: IProduct | string;
  quantity: number;
  subTotalPrice?: number;
   productName?: string;
}

export interface ICart {
  user: IUser | string;
  items: ICartItem[];
  totalPrice: number;
}

export interface ICartResponse {
  message: string;
  data: ICart;
}

