import { inject } from '@angular/core';
import { CanMatchFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

export const acountMatchGuard: CanMatchFn = (route, segments) => {
  const _auth = inject(AuthService);
  const _router = inject(Router);
  if(_auth.isAuthanticateClient()){
  return true;
  }
  else{
  _router.navigate(['/home'])
    return false;
  }
};
