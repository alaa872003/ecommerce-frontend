import { Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ISalesReportResponse } from '../models/report.model';

@Injectable({
  providedIn: 'root',
})
export class SalesReportService {
 apiURL = environment.apiURL + '/reports';
  constructor(private _http: HttpClient) {}

  getSalesReport(startDate: string, endDate: string): Observable<ISalesReportResponse> {
    const params = new HttpParams()
      .set('startDate', startDate)
      .set('endDate', endDate);
    return this._http.get<ISalesReportResponse>(`${this.apiURL}`, { params });
  }
}
