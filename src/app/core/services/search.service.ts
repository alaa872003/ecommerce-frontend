import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class SearchService {
  private readonly querySubject = new BehaviorSubject<string>('');
  readonly searchQuery$: Observable<string> = this.querySubject.asObservable();

  setQuery(query: string): void {
    this.querySubject.next(query.trim().toLowerCase());
  }

  clearQuery(): void {
    this.querySubject.next('');
  }

  getCurrentQuery(): string {
    return this.querySubject.value;
  }
}
