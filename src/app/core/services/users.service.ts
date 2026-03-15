import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BASE_URL } from './api';
import { User } from '../models/user.model';

@Injectable({ providedIn: 'root' })
export class UsersService {
  private http = inject(HttpClient);

  getMe() {
    return this.http.get<User>(`${BASE_URL}/users/me`);
  }

  getByUsername(username: string) {
    return this.http.get<User>(`${BASE_URL}/users/${username}`);
  }
}
