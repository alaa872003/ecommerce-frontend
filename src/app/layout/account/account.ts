import { Component, OnInit } from '@angular/core';
import { FormArray, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { UserService } from '../../core/services/user.service';
import { ActivatedRoute,  RouterLink } from '@angular/router';
import {  IUser } from '../../core/models/user.model';
import { environment } from '../../../environments/environment';
import { AuthService } from '../../core/services/auth.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-account',
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './account.html',
  styleUrl: './account.css',
})
export class Account implements OnInit{
staticURL = environment.staticFilesURL;
profile: FormGroup;
isEditng =false;

  constructor(private _userService: UserService, private _activeRoute: ActivatedRoute,private _auth:AuthService){
     this.profile = new FormGroup({
      name: new FormControl({value:'', disabled:true},[Validators.required, Validators.minLength(3)]),
      email: new FormControl({value:'', disabled:true},[Validators.required, Validators.email]),
      phone: new FormControl({value:'', disabled:true}, [Validators.required, Validators.pattern(/^01[0-9]{8}$/)]),
      addresses: new FormArray([])
    });
  }
    client!:IUser;
    ngOnInit(): void {
      const userId = this._auth.getUserIdFromToken();
        if (userId) {
          this._userService.getUserById(userId).subscribe({
          next: res => {
            this.client = res.data;

            this.profile.patchValue({
              name: this.client.name,
              email:this.client.email,
              phone: this.client.phone
            });

          },
          error: err => {
          console.error('Error loading user:', err);
        }
      });
    }

    }

    editData(){
      this.isEditng= true;
      this.profile.get('name')?.enable();
      this.profile.get('email')?.enable();
      this.profile.get('phone')?.enable();

      if (!this.profile.get('password')) {
        this.profile.addControl('password', new FormControl('', [Validators.minLength(5)]));
      }
    }

  saveData() {
    const formValue = this.profile.getRawValue();
    const updatedUser= {
      name: formValue.name,
      email: formValue.email,
      phone: formValue.phone,
      password: formValue.password ,
    };

    if (formValue.password && formValue.password.trim() !== "") {
      updatedUser.password = formValue.password;
    }
    this._userService.editUser(this._auth.getUserIdFromToken(), updatedUser).subscribe({
      next: res => {
        this.client = res.data;
        this.profile.patchValue({
          name: this.client.name,
          email: this.client.email,
          phone: this.client.phone,
        });
        this.profile.removeControl('password');

        this.profile.disable();
        this.isEditng = false;
      },
      error: err => console.error(err)
    });
    console.log("DATA SENT TO API:", updatedUser);

  }

  deleteAccount(){
     const userId = this._auth.getUserIdFromToken();
        if (userId) {
          this._userService.deleteUser(userId).subscribe({
          next: res => {
            console.log(res.message); 
            alert("Your account has been deleted.");
            this._auth.logOut();
          }
          })
}}
}

