import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Rej } from './rej';

describe('Rej', () => {
  let component: Rej;
  let fixture: ComponentFixture<Rej>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Rej]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Rej);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
