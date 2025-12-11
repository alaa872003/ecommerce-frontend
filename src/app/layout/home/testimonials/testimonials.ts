import { Component } from '@angular/core';
import { environment } from '../../../../environments/environment';
import { TestimonialService } from '../../../core/services/testimonial.service';
import { ITestimonial } from '../../../core/models/testimonial.model';

@Component({
  selector: 'app-testimonials',
  imports: [],
  templateUrl: './testimonials.html',
  styleUrl: './testimonials.css',
})
export class Testimonials {
    testimonials!:ITestimonial;
        staticURL = environment.staticFilesURL;
      constructor(private _testimonialService:TestimonialService){}
       ngOnInit(): void {
         this._testimonialService.getClientTestimonies().subscribe({

         next:res=>{
          this.testimonials = res.data;
         }

         })

      }
    }
