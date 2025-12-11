import { TestBed } from '@angular/core/testing';
import { CanDeactivateFn } from '@angular/router';

import { rejDeactivateGuard } from './rej-deactivate-guard';

describe('rejDeactivateGuard', () => {
  const executeGuard: CanDeactivateFn<unknown> = (...guardParameters) => 
      TestBed.runInInjectionContext(() => rejDeactivateGuard(...guardParameters));

  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  it('should be created', () => {
    expect(executeGuard).toBeTruthy();
  });
});
