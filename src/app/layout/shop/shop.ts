import { Component, OnInit } from '@angular/core';
import { ShopProducts } from './shop-products/shop-products';
import { Filtering, FilterState } from './filtering/filtering';
import { ProductService } from '../../core/services/product.service';
import { SearchService } from '../../core/services/search.service';
import { IProduct } from '../../core/models/product.model';

@Component({
  selector: 'app-shop',
  imports: [ShopProducts, Filtering],
  templateUrl: './shop.html',
  styleUrl: './shop.css',
})
export class Shop implements OnInit {
  allProducts: IProduct[] = [];
  filteredProducts: IProduct[] = [];
  currentFilters: FilterState = { priceRanges: [], colors: [], sizes: [] };
  searchTerm = '';

  constructor(
    private _productService: ProductService,
    private _searchService: SearchService
  ) {}

  ngOnInit(): void {
    this._productService.getAllProducts().subscribe({
      next: res => {
        this.allProducts = res.data;
        this.filteredProducts = res.data;
      }
    });

    this._searchService.searchQuery$.subscribe(query => {
      this.searchTerm = query;
      this.applyCurrentState();
    });
  }

  onFiltersChange(filters: FilterState): void {
    this.currentFilters = filters;
    this.applyCurrentState();
  }

  private applyCurrentState(): void {
    this.filteredProducts = this.allProducts.filter(product => {
      const matchesSearch = !this.searchTerm || [
        product.name,
        product.desc,
        product.sku,
        product.categorySlug?.name,
        product.subcategorySlug?.name,
      ].some(value => value?.toLowerCase().includes(this.searchTerm));

      const matchesPrice = !this.currentFilters.priceRanges.length || this.currentFilters.priceRanges.some(range => {
        const [min, max] = range.split('-').map(value => Number(value));
        return product.price >= min && product.price <= max;
      });

      const matchesColor = !this.currentFilters.colors.length || (product.color ? this.currentFilters.colors.includes(product.color) : false);
      const matchesSize = !this.currentFilters.sizes.length || (product.sizes ? product.sizes.some((size: string) => this.currentFilters.sizes.includes(size)) : false);

      return matchesSearch && matchesPrice && matchesColor && matchesSize;
    });
  }
}
