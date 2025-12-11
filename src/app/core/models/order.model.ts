import { ICartItem } from './cart.model';
import { IUser } from './user.model';

export interface IOrderItem {
  product: string | { _id: string; name: string; price: number };
  quantity: number;
  productPrice: number;
  subTotalPrice: number;
}

export interface IOrder {
  _id: string;
  user: IUser;
  items: IOrderItem[];
  totalPrice: number;
  status: 'pending' | 'processing' | 'shipping' | 'delivered' | 'refused' | 'cancelledByClient' | 'cancelledByAdmin' | 'refunded' | 'returned';
  isViewed: boolean;
  orderedAt: Date;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface IOrdersResponse {
  message: string;
  data: IOrder[];
}

export interface ICreateOrderResponse {
  message: string;
  data: IOrder;
}
