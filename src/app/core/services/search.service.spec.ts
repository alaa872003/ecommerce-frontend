import { TestBed } from '@angular/core/testing';
import { SearchService } from './search.service';

describe('SearchService', () => {
  let service: SearchService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SearchService);
  });

  it('should emit the latest search query', () => {
    let latestValue: string | null = null;
    service.searchQuery$.subscribe(value => latestValue = value);

    service.setQuery('shirt');

    expect(latestValue).toBe('shirt');
  });

  it('should clear the current query', () => {
    service.setQuery('bag');
    service.clearQuery();

    expect(service.getCurrentQuery()).toBe('');
  });
});
