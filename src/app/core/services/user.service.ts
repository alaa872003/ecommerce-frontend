import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { AuthService } from './auth.service';
import { environment } from '../../../environments/environment';
import { IUser, IUserResponse, IUsersResponse } from '../models/user.model';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class UserService {
   constructor(private _http:HttpClient,private _auth:AuthService){}
  apiURL = environment.apiURL + '/user'

  getAllUsers():Observable<IUsersResponse>{
      return this._http.get<IUsersResponse>(this.apiURL);
  }

  addUser(user:IUser):Observable<IUser>{
    return this._http.post<IUser>(this.apiURL,user);
  }

  getUserById(id:string):Observable<IUserResponse>{
    return this._http.get<IUserResponse>(`${this.apiURL}/${id}`);
  }
  editUser(id:string,updated:Partial<IUser>):Observable<IUserResponse>{
    return this._http.put<IUserResponse>(`${this.apiURL}/${id}`,updated);
  }
  deleteUser(id:string):Observable<IUserResponse>{
    return this._http.delete<IUserResponse>(`${this.apiURL}/${id}`);
  }

}
