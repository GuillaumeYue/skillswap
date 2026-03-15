import { User } from './user.model';
import { Job } from './job.model';

export type ProposalStatus = 'pending' | 'accepted' | 'rejected' | 'withdrawn';

export interface Proposal {
  id: string;
  job_id: string;
  job?: Job;
  freelancer_id: string;
  freelancer?: User;
  price: number;
  cover_letter: string;
  status: ProposalStatus;
  created_at: string;
}
