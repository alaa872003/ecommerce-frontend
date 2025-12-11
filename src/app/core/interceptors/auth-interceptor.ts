import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { AuthService } from '../services/auth.service';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
    console.log('Interceptor Fired!');

    const _auth = inject(AuthService);
  const token = _auth.getToken();
  console.log("Interceptor Token:", token);
  if(token){
    const cloned = req.clone({
      setHeaders:{
        Authorization: `Bearer ${token}`
      }
    })
    
    return next(cloned);
  }
  return next(req);
};
