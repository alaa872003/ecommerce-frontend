import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RecentProduct } from './recent-product';

describe('RecentProduct', () => {
  let component: RecentProduct;
  let fixture: ComponentFixture<RecentProduct>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RecentProduct]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RecentProduct);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
