import { Component, EventEmitter, Output } from '@angular/core';

export interface FilterState {
  priceRanges: string[];
  colors: string[];
  sizes: string[];
}

@Component({
  selector: 'app-filtering',
  imports: [],
  templateUrl: './filtering.html',
  styleUrl: './filtering.css',
})
export class Filtering {
  @Output() filtersChange = new EventEmitter<FilterState>();

  private selectedPrices = new Set<string>();
  private selectedColors = new Set<string>();
  private selectedSizes = new Set<string>();

  onCheckboxChange(type: 'price' | 'color' | 'size', value: string, checked: boolean) {
    const set = this.getSet(type);

    if (checked) {
      set.add(value);
    } else {
      set.delete(value);
    }

    this.filtersChange.emit({
      priceRanges: Array.from(this.selectedPrices),
      colors: Array.from(this.selectedColors),
      sizes: Array.from(this.selectedSizes),
    });
  }

  private getSet(type: 'price' | 'color' | 'size') {
    if (type === 'price') return this.selectedPrices;
    if (type === 'color') return this.selectedColors;
    return this.selectedSizes;
  }
}
