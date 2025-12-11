import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { Observable } from 'rxjs';
import { ITestimonialResponse } from '../models/testimonial.model';

@Injectable({
  providedIn: 'root',
})

export class TestimonialService {
  apiURL = environment.apiURL + '/testimonies';

  constructor(private _http: HttpClient) {}

  addTestimonial(userId: string, review: string): Observable<ITestimonialResponse> {
    return this._http.post<ITestimonialResponse>(this.apiURL, { userId, review });
  }

  approveTestimonial(testimonyId: string): Observable<ITestimonialResponse> {
    return this._http.put<ITestimonialResponse>(`${this.apiURL}/${testimonyId}/approve`, {});
  }

  deleteTestimonial(testimonyId: string): Observable<ITestimonialResponse> {
    return this._http.delete<ITestimonialResponse>(`${this.apiURL}/${testimonyId}`);
  }

  getClientTestimonies(): Observable<ITestimonialResponse> {
    return this._http.get<ITestimonialResponse>(`${this.apiURL}/user`);
  }

  getAllTestimonies(): Observable<ITestimonialResponse> {
    return this._http.get<ITestimonialResponse>(this.apiURL);
  }

  getNewTestimonies(): Observable<ITestimonialResponse> {
    return this._http.get<ITestimonialResponse>(`${this.apiURL}/new`);
  }
}
