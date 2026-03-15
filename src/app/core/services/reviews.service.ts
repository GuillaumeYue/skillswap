import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BASE_URL } from './api';
import { Review } from '../models/review.model';

@Injectable({ providedIn: 'root' })
export class ReviewsService {
  private http = inject(HttpClient);

  submit(
    jobId: string,
    data: { target_id: string; rating: number; comment?: string }
  ) {
    return this.http.post<Review>(`${BASE_URL}/jobs/${jobId}/reviews`, data);
  }

  getForUser(userId: string) {
    return this.http.get<Review[]>(`${BASE_URL}/reviews/user/${userId}`);
  }
}
