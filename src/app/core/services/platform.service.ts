import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BASE_URL } from './api';
import { PlatformStats } from '../models/platform-stats.model';

@Injectable({ providedIn: 'root' })
export class PlatformService {
  private http = inject(HttpClient);

  getStats() {
    return this.http.get<PlatformStats>(`${BASE_URL}/platform/stats`);
  }
}
