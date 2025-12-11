import { Component, OnInit } from '@angular/core';
import { TestimonialService } from '../../core/services/testimonial.service';
import { ITestimonial, ITestimonialUser } from '../../core/models/testimonial.model';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-testimonials',
  imports: [CommonModule],
  templateUrl: './testimonials.html',
  styleUrls: ['./testimonials.css']
})
export class Testimonials implements OnInit {
  testimonials: ITestimonial[] = [];
  loading = true;

  constructor(private testimonialService: TestimonialService) {}

  ngOnInit() {
    this.loadNewTestimonials();
  }

  loadNewTestimonials() {
    this.testimonialService.getNewTestimonies().subscribe({
      next: res => {
        this.testimonials = res.data;
        this.loading = false;
      },
      error: err => {
        console.error(err);
        this.loading = false;
      }
    });
  }

  approve(testimony: ITestimonial) {
    if (!testimony._id) return;
    this.testimonialService.approveTestimony(testimony._id).subscribe({
      next: res => {
        testimony.isApproved = true;
        this.testimonials = this.testimonials.filter(t => t._id !== testimony._id);
      },
      error: err => console.error(err)
    });
  }

  delete(testimony: ITestimonial) {
    if (!testimony._id) return;
    this.testimonialService.deleteTestimony(testimony._id).subscribe({
      next: res => {
        this.testimonials = this.testimonials.filter(t => t._id !== testimony._id);
      },
      error: err => console.error(err)
    });
  }

  // getUserName(user: ITestimonialUser | string): string {
  //   if (!user) return 'Unknown';
  //   if (typeof user === 'object' && 'name' in user) return user.name || 'Unknown';
  //   return user;
  // }
}
