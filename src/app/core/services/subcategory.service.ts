import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { Observable } from 'rxjs';
import { ISubcategoriesResponse, ISubcategory, ISubcategoryResponse } from '../models/subCategory.model';

@Injectable({
  providedIn: 'root',
})
export class SubcategoryService {
    constructor(private _http:HttpClient){}
apiURL = environment.apiURL + '/subcategory';

  getAllSubCategories():Observable<ISubcategoriesResponse>{
    return this._http.get<ISubcategoriesResponse>(this.apiURL);
  }

  getSubCategoriesByCategory(slug:string):Observable<ISubcategoriesResponse>{
    return this._http.get<ISubcategoriesResponse>(`${this.apiURL}/category/${slug}`);
  }

  getSubCategoryBySlug(slug: string): Observable<ISubcategoryResponse> {
    return this._http.get<ISubcategoryResponse>(`${this.apiURL}/slug/${slug}`);
  }

  getSubCategoryById(id: string): Observable<ISubcategoryResponse> {
    return this._http.get<ISubcategoryResponse>(`${this.apiURL}/${id}`);
  }

  addSubCategory(subcategoryData:ISubcategory): Observable<ISubcategoryResponse> {
    return this._http.post<ISubcategoryResponse>(this.apiURL, subcategoryData);
  }

  editSubCategory(id: string,updateData:ISubcategory): Observable<ISubcategoryResponse> {
    return this._http.put<ISubcategoryResponse>(`${this.apiURL}/${id}`, updateData);
  }

  deleteSubCategory(id: string): Observable<ISubcategory> {
    return this._http.delete< ISubcategory>(`${this.apiURL}/${id}`);
  }
}
