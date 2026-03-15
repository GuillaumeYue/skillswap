import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { HttpErrorResponse } from '@angular/common/http';
import { JobsService } from '../../../../core/services/jobs.service';
import { Job } from '../../../../core/models/job.model';
import { ErrorAlertComponent } from '../../../../shared/components/error-alert/error-alert';

@Component({
  selector: 'app-my-postings',
  imports: [RouterLink, ErrorAlertComponent],
  templateUrl: './my-postings.html',
  styleUrl: './my-postings.scss',
})
export class MyPostings implements OnInit {
  private jobsService = inject(JobsService);
  private cdr = inject(ChangeDetectorRef);

  jobs: Job[] = [];
  errorMessage: string | null = null;
  loading = true;
  skeletonItems = [1, 2, 3, 4, 5];

  ngOnInit() {
    this.jobsService.myPostings().subscribe({
      next: (jobs) => {
        this.jobs = jobs;
        this.loading = false;
        this.cdr.detectChanges();
      },
      error: (err: HttpErrorResponse) => {
        this.loading = false;
        this.errorMessage = err.error?.message ?? err.message ?? 'Failed to load postings';
        this.cdr.detectChanges();
      },
    });
  }
}
