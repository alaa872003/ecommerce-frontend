import { Component, OnInit } from '@angular/core';
import { OrderService } from '../../core/services/order.service';
import { IOrder } from '../../core/models/order.model';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-dashboard-orders',
  imports:[CommonModule],
  templateUrl: 'orders.html',
  styleUrls: ['orders.css']
})
export class DashboardOrdersComponent implements OnInit {
  orders: IOrder[] = [];

  constructor(private orderService: OrderService) {}

  ngOnInit(): void {
    this.loadOrders();
  }

  loadOrders(): void {
    this.orderService.getAllOrders().subscribe({
      next: res => this.orders = res.data,
      error: err => console.error(err)
    });
  }

  errorMessage: string |null =null;

updateStatus(order: IOrder, event: Event): void {
  const target = event.target as HTMLSelectElement;
  const newStatus = target.value as IOrder['status'];

  this.orderService.updateStatus(order._id, newStatus).subscribe({
    next: res => {
      order.status = newStatus;
      this.errorMessage = null;
    },
    error: err => {
      console.error(err);
      if (err.error?.message) {
        this.errorMessage = err.error.message;
        this.errorMessage = 'Something went wrong';
      }
    }
  });
}

//  updateStatus(order: IOrder, event: Event): void {
//   const target = event.target as HTMLSelectElement ;

//   if (!target) return;

//   const newStatus = target.value as IOrder['status'];

//   console.log('New status:', newStatus);

//   this.orderService.updateStatus(order._id, newStatus).subscribe({
//     next: () => {
//       order.status = newStatus;
//     },
//     error: (err) => console.error(err),
//   });
// }
trackByOrderId(index: number, order: IOrder): string {
  return order._id;
}

// updateStatus(order: IOrder, target: HTMLSelectElement): void {
//   const newStatus = target.value;
//   this.orderService.updateStatus(order._id, newStatus).subscribe(() => {
//     order.status = newStatus;
//   });
// }

}
