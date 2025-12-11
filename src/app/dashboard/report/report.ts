import { Component } from '@angular/core';
import { ISalesReport } from '../../core/models/report.model';
import { SalesReportService } from '../../core/services/sales-report.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-report',
  imports: [CommonModule],
  templateUrl: './report.html',
  styleUrl: './report.css',
})
export class Report {
      salesReport!: ISalesReport;

    constructor(private _reportService: SalesReportService) {}

   loadReport(startDate: string, endDate: string) {
    this._reportService.getSalesReport(startDate, endDate).subscribe({
      next: res => {
        this.salesReport = res.data[0];
      },
      error: err => console.error(err)
    });}
}
