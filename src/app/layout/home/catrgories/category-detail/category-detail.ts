import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CategoryService } from '../../../../core/services/category.service';
import { ICategory } from '../../../../core/models/category.model';

@Component({
  selector: 'app-category-detail',
  imports: [],
  templateUrl: './category-detail.html',
  styleUrl: './category-detail.css',
})
export class CategoryDetail {
   constructor(private _categoryService:CategoryService){}
@Input() myCategory!:ICategory
// @Output() like:EventEmitter<string> = new EventEmitter<string>();

// @Output() deleteProduct:EventEmitter<void> = new EventEmitter<void>();
// doLike(){
// this.like.emit(`I like ${this.myCategory.name}`)
// }
}
