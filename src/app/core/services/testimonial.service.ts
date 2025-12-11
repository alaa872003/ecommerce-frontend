import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { ITestimonial } from '../models/testimonial.model';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class TestimonialService {
  private apiUrl = `${environment.apiURL}/testimony`;

  constructor(private http: HttpClient) {}

  // Client adds new testimonial
  addTestimonial(userId: string, review: string): Observable<{ message: string; data: ITestimonial }> {
    return this.http.post<{ message: string; data: ITestimonial }>(this.apiUrl, { userId, review });
  }

  // Admin: get all testimonials
  getAllTestimonies(): Observable<{ message: string; data: ITestimonial[] }> {
    return this.http.get<{ message: string; data: ITestimonial[] }>(`${this.apiUrl}/all`);
  }

  // Admin: get new testimonials (isApproved=false)
  getNewTestimonies(): Observable<{ message: string; data: ITestimonial[] }> {
    return this.http.get<{ message: string; data: ITestimonial[] }>(`${this.apiUrl}/new`);
  }

  // Admin approves testimonial
  approveTestimony(testimonyId: string): Observable<{ message: string; data: ITestimonial }> {
    return this.http.put<{ message: string; data: ITestimonial }>(`${this.apiUrl}/${testimonyId}`, {});
  }

  // Admin deletes testimonial
  deleteTestimony(testimonyId: string): Observable<{ message: string }> {
    return this.http.delete<{ message: string }>(`${this.apiUrl}/${testimonyId}`);
  }

  // Client: get approved testimonials
  getClientTestimonies(): Observable<{ message: string; data: ITestimonial[] }> {
    return this.http.get<{ message: string; data: ITestimonial[] }>(this.apiUrl);
  }
}
