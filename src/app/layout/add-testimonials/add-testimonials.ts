import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { TestimonialService } from '../../core/services/testimonial.service';
import { AuthService } from '../../core/services/auth.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-add-testimonial',
  imports:[ReactiveFormsModule,CommonModule],
  templateUrl: 'add-testimonials.html',
  styleUrls: ['add-testimonials.css']
})
export class AddTestimonials {
  testimonialForm: FormGroup;
  successMessage = '';
  errorMessage = '';

  constructor(
    private fb: FormBuilder,
    private testimonialService: TestimonialService,
    private authService: AuthService
  ) {
    this.testimonialForm = this.fb.group({
      review: ['', [Validators.required, Validators.minLength(5)]]
    });
  }

  submitTestimonial() {
    if (this.testimonialForm.invalid) return;

    const userId = this.authService.getUserIdFromToken();
    const review = this.testimonialForm.value.review;

    this.testimonialService.addTestimonial(userId, review).subscribe({
      next: res => {
        this.successMessage = 'Testimonial submitted successfully, waiting for approval.';
        this.errorMessage = '';
        this.testimonialForm.reset();
      },
      error: err => {
        this.errorMessage = err?.error?.message || 'Something went wrong.';
        this.successMessage = '';
      }
    });
  }
}
