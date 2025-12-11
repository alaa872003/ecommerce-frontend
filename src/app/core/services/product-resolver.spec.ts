import { TestBed } from '@angular/core/testing';
import { ResolveFn } from '@angular/router';

import { productResolverResolver } from './product-resolver';

describe('productResolverResolver', () => {
  const executeResolver: ResolveFn<boolean> = (...resolverParameters) =>
      TestBed.runInInjectionContext(() => productResolverResolver(...resolverParameters));

  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  it('should be created', () => {
    expect(executeResolver).toBeTruthy();
  });
});
