import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CategoryService } from '../../../../core/services/category.service';
import { ICategory } from '../../../../core/models/category.model';
import { environment } from '../../../../../environments/environment';

@Component({
  selector: 'app-category-detail',
  imports: [],
  templateUrl: './category-detail.html',
  styleUrl: './category-detail.css',
})
export class CategoryDetail {
   staticURL = environment.staticFilesURL;
   constructor(private _categoryService:CategoryService){}
@Input() myCategory!:ICategory

  getImageUrl(imgURL?: string) {
    if (!imgURL) return '';
    if (imgURL.startsWith('http')) return imgURL;
    if (imgURL.startsWith('/')) return imgURL;
    if (imgURL.startsWith('img/')) return '/' + imgURL;
    return `${this.staticURL}/${imgURL}`;
  }
// @Output() like:EventEmitter<string> = new EventEmitter<string>();

// @Output() deleteProduct:EventEmitter<void> = new EventEmitter<void>();
// doLike(){
// this.like.emit(`I like ${this.myCategory.name}`)
// }
}
