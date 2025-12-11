import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddTestimonials } from './add-testimonials';

describe('AddTestimonials', () => {
  let component: AddTestimonials;
  let fixture: ComponentFixture<AddTestimonials>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddTestimonials]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AddTestimonials);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
