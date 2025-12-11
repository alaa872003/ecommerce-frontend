// src/app/core/models/cart.model.ts
export interface ICartItem {
  product: string | { _id: string; name: string; price: number; imgURL?: string };
  quantity: number;
  subTotalPrice?: number;
}

export interface ICart {
  _id: string;
  user: string;
  items: ICartItem[];
  totalPrice: number;
}


export interface ICartResponse {
  message: string;
  data: ICart;
}

export interface ICartItem {
  product: string | { _id: string; name: string; price: number; imgURL?: string };
  quantity: number;
  subTotalPrice?: number;
}

