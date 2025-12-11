import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BestsellerProducts } from './bestseller-products';

describe('BestsellerProducts', () => {
  let component: BestsellerProducts;
  let fixture: ComponentFixture<BestsellerProducts>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BestsellerProducts]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BestsellerProducts);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
