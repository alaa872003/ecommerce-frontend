import { TestBed } from '@angular/core/testing';
import { CanMatchFn } from '@angular/router';

import { acountMatchGuard } from './acount-match-guard';

describe('acountMatchGuard', () => {
  const executeGuard: CanMatchFn = (...guardParameters) => 
      TestBed.runInInjectionContext(() => acountMatchGuard(...guardParameters));

  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  it('should be created', () => {
    expect(executeGuard).toBeTruthy();
  });
});
