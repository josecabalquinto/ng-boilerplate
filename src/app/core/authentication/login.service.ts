import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { Observable, tap, catchError, throwError } from 'rxjs';
import { environment } from 'src/app/environments/environment';
import { AuthSessionService } from './auth-session.service';
import { LoginPayload, LoginResponse } from './auth.models';

@Injectable({ providedIn: 'root' })
export class LoginService {
  private readonly apiUrl = `${environment.apiUrl}/auth/login`;

  constructor(
    private http: HttpClient,
    private router: Router,
    private session: AuthSessionService,
  ) {}

  login(payload: LoginPayload): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(this.apiUrl, payload).pipe(
      tap((response) => this.session.persist(response)),
      catchError((error) => {
        const message = error?.error?.message ?? 'Login failed. Please try again.';
        return throwError(() => new Error(message));
      })
    );
  }

  logout(): void {
    this.session.clear();
    this.router.navigate(['/login']);
  }
}
