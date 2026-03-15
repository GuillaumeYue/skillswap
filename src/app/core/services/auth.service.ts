import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, tap } from 'rxjs';
import { Router } from '@angular/router';
import { BASE_URL } from './api';
import { TokenService } from './token.service';
import { User } from '../models/user.model';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private http = inject(HttpClient);
  private router = inject(Router);
  private tokenService = inject(TokenService);

  currentUser$ = new BehaviorSubject<User | null>(null);
  /** true once the initial /users/me attempt has settled (success or fail) */
  isReady$ = new BehaviorSubject<boolean>(false);

  register(data: {
    name: string;
    username: string;
    email: string;
    password: string;
    bio?: string;
    skills: string[];
  }) {
    return this.http.post(`${BASE_URL}/auth/register`, data);
  }

  login(email: string, password: string) {
    return this.http
      .post<{ token: string; user: User }>(`${BASE_URL}/auth/login`, {
        email,
        password,
      })
      .pipe(
        tap((res) => {
          this.tokenService.setToken(res.token);
          if (res.user) {
            this.currentUser$.next(res.user);
            this.isReady$.next(true);
          }
        })
      );
  }

  logout() {
    this.tokenService.clear();
    this.currentUser$.next(null);
    this.isReady$.next(false);
    this.router.navigate(['/login']);
  }

  loadCurrentUser() {
    return this.http.get<User>(`${BASE_URL}/users/me`).pipe(
      tap({
        next: (user) => {
          this.currentUser$.next(user);
          this.isReady$.next(true);
        },
        error: () => {
          this.isReady$.next(true);
        },
      })
    );
  }
}