import { Injectable } from '@angular/core';
import { AuthUser, LoginResponse } from './auth.models';

@Injectable({ providedIn: 'root' })
export class AuthSessionService {
  private readonly TOKEN_KEY = 'auth_token';
  private readonly USER_KEY  = 'auth_user';

  // ── Getters ──────────────────────────────────────────────────────────────

  get token(): string | null {
    return localStorage.getItem(this.TOKEN_KEY);
  }

  get user(): AuthUser | null {
    const raw = localStorage.getItem(this.USER_KEY);
    return raw ? (JSON.parse(raw) as AuthUser) : null;
  }

  get isLoggedIn(): boolean {
    return !!this.token;
  }

  // ── Setters ──────────────────────────────────────────────────────────────

  persist(response: LoginResponse): void {
    localStorage.setItem(this.TOKEN_KEY, response.token);
    localStorage.setItem(this.USER_KEY, JSON.stringify(response.user));
  }

  clear(): void {
    localStorage.removeItem(this.TOKEN_KEY);
    localStorage.removeItem(this.USER_KEY);
  }
}
