import { Component, OnInit } from '@angular/core';
import { ICategory } from '../../../core/models/category.model';
import { environment } from '../../../../environments/environment';
import { CategoryService } from '../../../core/services/category.service';
import { CategoryDetail } from "./category-detail/category-detail";

@Component({
  selector: 'app-catrgories',
  imports: [CategoryDetail],
  templateUrl: './catrgories.html',
  styleUrl: './catrgories.css',
})
export class Catrgories implements OnInit{
  categories!:ICategory[];

  staticURL = environment.staticFilesURL;
constructor(private _categoryService:CategoryService){}
 ngOnInit(): void {
   this._categoryService.getAllCategories().subscribe(
    {
     next:res=>{
      this.categories = res.data;
     }
    }
   )

  }
}
