import { inject } from '@angular/core';
import { HttpInterceptorFn } from '@angular/common/http';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';
import { AlertService } from '../services/alert.service';

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  const router = inject(Router);
  const alert = inject(AlertService);

  return next(req).pipe(
    catchError((error) => {
      const message = error?.error?.message ?? 'Something went wrong.';

      switch (error.status) {
        case 401:
          alert.error('Session expired. Please log in again.', 'Unauthorized');
          router.navigate(['/authentication/login']);
          break;
        case 403:
          alert.error('You do not have permission to do this.', 'Forbidden');
          router.navigate(['/authentication/error']);
          break;
        case 422:
          alert.error(message, 'Validation Error');
          break;
        case 500:
          alert.error('Server error. Please try again later.', 'Server Error');
          break;
        default:
          alert.error(message);
      }

      return throwError(() => error);
    })
  );
};
