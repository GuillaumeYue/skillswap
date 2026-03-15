import { User } from './user.model';

export type JobStatus = 'open' | 'in_progress' | 'completed';

export interface Job {
  id: string;
  title: string;
  description: string;
  budget: number;
  category: string;
  status: JobStatus;
  owner_id: string;
  owner?: User;
  freelancer_id?: string;
  freelancer?: User;
  created_at: string;
  updated_at: string;
}
