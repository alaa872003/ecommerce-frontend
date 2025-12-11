import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

export const clientGuard: CanActivateFn = (route, state) => {

  const _auth = inject(AuthService);
  const _router = inject(Router);
  console.log("Is Auth?", _auth.isAuthanticateClient());
console.log("Token:", _auth.getToken());
  if(_auth.isAuthanticateClient()){
  console.log('clientGuard check:', _auth.getToken(), state.url);

  return true;
  }
  else{
  _router.navigate(['/home'])
    return false;
  }
};
