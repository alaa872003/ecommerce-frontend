import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Catrgories } from './catrgories';

describe('Catrgories', () => {
  let component: Catrgories;
  let fixture: ComponentFixture<Catrgories>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Catrgories]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Catrgories);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
