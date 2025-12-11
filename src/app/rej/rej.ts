import { Component } from '@angular/core';
import { FormControl, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { IUser } from '../core/models/user.model';
import { UserService } from '../core/services/user.service';
import { AuthService } from '../core/services/auth.service';
import { ICanComponentDeactivate } from '../core/guards/rej-deactivate-guard';

@Component({
  selector: 'app-rej',
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './rej.html',
  styleUrl: './rej.css',
})
export class Rej implements ICanComponentDeactivate {
  rejForm: FormGroup;
  isSubmit = false;

  constructor(
    private _userService: UserService,
    private _authService: AuthService,
    private _router: Router
  ) {
    this.rejForm = new FormGroup({
      name: new FormControl('', [Validators.required, Validators.minLength(3)]),
      email: new FormControl('', [Validators.required, Validators.email]),
      password: new FormControl('', [Validators.required, Validators.minLength(5)]),
      phone: new FormControl('', [Validators.required, Validators.pattern(/^01[0-9]{8}$/)])
    });
  }

  canDeactivate(): boolean {
    if (this.rejForm.invalid && this.rejForm.dirty && !this.isSubmit) {
      return confirm('Are you sure you want to leave this page?');
    }
    return true;
  }

  onSubmit() {
    if (this.rejForm.invalid) {
      this.rejForm.markAllAsTouched();
      return;
    }
    this.isSubmit = true;

    const formValue = this.rejForm.value;

    const newUser: IUser = {
      name: formValue.name,
      email: formValue.email,
      password: formValue.password,
      phone: formValue.phone,
      role: 'client',
      token: '',
    };
    this._userService.addUser(newUser).subscribe({
      next: (user: IUser) => {
        this._authService.login({
          email: formValue.email,
          password: formValue.password
        }).subscribe({
          next: () => {
            this._router.navigate(['/home'])
          },
          error: (err) => {
            alert('User registered but login failed. Please login manually.');
          }
        });
      },
      error: (err) => {
        alert('Something went wrong while registering the user.');
      }
    });
  }
}
