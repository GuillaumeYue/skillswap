import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BASE_URL } from './api';
import { Proposal } from '../models/proposal.model';

@Injectable({ providedIn: 'root' })
export class ProposalsService {
  private http = inject(HttpClient);

  submit(jobId: string, data: { price: number; cover_letter: string }) {
    return this.http.post<Proposal>(
      `${BASE_URL}/jobs/${jobId}/proposals`,
      data
    );
  }

  getForJob(jobId: string) {
    return this.http.get<Proposal[]>(`${BASE_URL}/jobs/${jobId}/proposals`);
  }

  accept(proposalId: string) {
    return this.http.patch<Proposal>(
      `${BASE_URL}/proposals/${proposalId}/accept`,
      {}
    );
  }

  myBids() {
    return this.http.get<Proposal[]>(`${BASE_URL}/proposals/my-bids`);
  }

  withdraw(proposalId: string) {
    return this.http.delete<void>(`${BASE_URL}/proposals/${proposalId}`);
  }
}
