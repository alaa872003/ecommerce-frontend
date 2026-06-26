import { Component, OnInit } from '@angular/core';
import { AuthService } from '../../core/services/auth.service';
import { OrderService } from '../../core/services/order.service';
import { IOrder } from '../../core/models/order.model';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-order',
  imports:[CommonModule, RouterLink],
  templateUrl: './order.html',
  styleUrls: ['./order.css']
})
export class Order implements OnInit {
  orders: IOrder[] = [];
  userId: string = 'guest';

  constructor(private orderService: OrderService, private authService: AuthService) {}

  ngOnInit(): void {
    this.userId = this.authService.getUserIdFromToken() || 'guest';
    this.loadOrders();
  }

  loadOrders(): void {
    this.orderService.getClientOrders(this.userId).subscribe({
      next: res => this.orders = res.data,
      error: err => console.error(err)
    });
  }

  cancelOrder(orderId: string): void {
    this.orderService.cancelOrderByClient(orderId).subscribe({
      next: () => this.loadOrders(),
      error: err => console.error(err)
    });
  }

  getProductName(item: any): string {
    if (!item.product) return '';

    if (typeof item.product === 'object' && 'name' in item.product) {
      return item.product.name;
    }

    return item.product as string;
  }
}

