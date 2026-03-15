import { User } from './user.model';

export interface Review {
  id: string;
  job_id: string;
  reviewer_id: string;
  reviewer?: User;
  target_id: string;
  target?: User;
  rating: number;
  comment?: string;
  created_at: string;
}
