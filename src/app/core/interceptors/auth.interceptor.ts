import { inject } from '@angular/core';
import { HttpInterceptorFn } from '@angular/common/http';
import { AuthSessionService } from '../authentication/auth-session.service';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const session = inject(AuthSessionService);

  if (!session.token) return next(req);

  const authedReq = req.clone({
    setHeaders: { Authorization: `Bearer ${session.token}` },
  });

  return next(authedReq);
};
