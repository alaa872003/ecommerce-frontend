import { Component, OnInit } from '@angular/core';
import { RouterLink, RouterLinkActive } from "@angular/router";
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-topbar',
  imports: [RouterLink,RouterLinkActive],
  templateUrl: './topbar.html',
  styleUrl: './topbar.css',
})
export class Topbar implements OnInit{
constructor(private _authService:AuthService){}
  ngOnInit(): void {
    this._authService.getUserData().subscribe((data)=>{
      if(data){
        this.name = data.name;
        console.log(this.name);
      }
      else{
        this.name='';
      }
    }

)}
  logout(){
    this._authService.logOut();
  }
name='';
}
