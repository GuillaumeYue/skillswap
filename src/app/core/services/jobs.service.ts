import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BASE_URL } from './api';
import { Job } from '../models/job.model';

@Injectable({ providedIn: 'root' })
export class JobsService {
  private http = inject(HttpClient);

  search(filters?: {
    category?: string;
    status?: string;
    min_budget?: number;
  }) {
    return this.http.post<Job[]>(`${BASE_URL}/jobs/search`, filters ?? {});
  }

  create(data: {
    title: string;
    description: string;
    budget: number;
    category: string;
  }) {
    return this.http.post<Job>(`${BASE_URL}/jobs`, data);
  }

  getById(jobId: string) {
    return this.http.get<Job>(`${BASE_URL}/jobs/${jobId}`);
  }

  update(
    jobId: string,
    data: Partial<{
      title: string;
      description: string;
      budget: number;
      category: string;
      status: string;
    }>
  ) {
    return this.http.patch<Job>(`${BASE_URL}/jobs/${jobId}`, data);
  }

  myPostings() {
    return this.http.get<Job[]>(`${BASE_URL}/jobs/my-postings`);
  }

  complete(jobId: string) {
    return this.http.patch<Job>(`${BASE_URL}/jobs/${jobId}/complete`, {});
  }
}
