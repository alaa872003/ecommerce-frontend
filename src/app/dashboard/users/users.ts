import { Component, OnInit } from '@angular/core';
import { IUser } from '../../core/models/user.model';
import { UserService } from '../../core/services/user.service';

@Component({
  selector: 'app-users',
  imports: [],
  templateUrl: './users.html',
  styleUrl: './users.css',
})
export class Users implements OnInit {
  users!:IUser[]
  constructor(private _userService:UserService){}
  ngOnInit() {
    this._userService.getAllUsers().subscribe({

       next:res=>{
        this.users = res.data;
       }

    })
  }

}
