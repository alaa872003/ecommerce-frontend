import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { SearchService } from '../../../core/services/search.service';

@Component({
  selector: 'app-topbar',
  imports: [RouterLink, RouterLinkActive, FormsModule],
  templateUrl: './topbar.html',
  styleUrl: './topbar.css',
})
export class Topbar implements OnInit {
  name = '';
  searchValue = '';

  constructor(
    private _authService: AuthService,
    private _searchService: SearchService,
    private _router: Router
  ) {}

  ngOnInit(): void {
    this._authService.getUserData().subscribe((data) => {
      this.name = data ? data.name : '';
    });

    this._searchService.searchQuery$.subscribe((query) => {
      this.searchValue = query;
    });
  }

  logout(): void {
    this._authService.logOut();
  }

  onSearch(): void {
    this._searchService.setQuery(this.searchValue);
    if (!this._router.url.includes('/shop')) {
      this._router.navigate(['/shop']);
    }
  }
}

