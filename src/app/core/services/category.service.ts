import { Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { ICategoriesResponse, ICategory, ICategoryResponse } from '../models/category.model';
import { MOCK_CATEGORIES } from '../mock/categories.mock';

@Injectable({
  providedIn: 'root',
})
export class CategoryService {
      constructor(private _http:HttpClient){}
apiURL = environment.apiURL + '/category';

  getAllCategories():Observable<ICategoriesResponse>{
    return of({ message: 'success', data: MOCK_CATEGORIES });
  }

    getCategoryBySlug(slug: string): Observable<ICategoryResponse> {
    return this._http.get<ICategoryResponse>(`${this.apiURL}/slug/${slug}`);
  }

  getCategoryById(id: string): Observable<ICategoryResponse> {
    return this._http.get<ICategoryResponse>(`${this.apiURL}/${id}`);
  }
  addCategory(categoryData:ICategory): Observable<ICategoryResponse> {
    return this._http.post<ICategoryResponse>(this.apiURL, categoryData);
  }

  editCategory(slug: string, updateData:ICategory): Observable<ICategoryResponse> {
    return this._http.put<ICategoryResponse>(`${this.apiURL}/${slug}`, updateData);
  }

  deleteCategory(slug: string): Observable<ICategory> {
    return this._http.delete<ICategory>(`${this.apiURL}/${slug}`);
  }
}
