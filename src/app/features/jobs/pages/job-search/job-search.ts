import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
} from '@angular/forms';
import { RouterLink } from '@angular/router';
import { SlicePipe } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { JobsService } from '../../../../core/services/jobs.service';
import { Job } from '../../../../core/models/job.model';
import { ErrorAlertComponent } from '../../../../shared/components/error-alert/error-alert';

@Component({
  selector: 'app-job-search',
  imports: [ReactiveFormsModule, RouterLink, ErrorAlertComponent, SlicePipe],
  templateUrl: './job-search.html',
  styleUrl: './job-search.scss',
})
export class JobSearch implements OnInit {
  private fb = inject(FormBuilder);
  private jobsService = inject(JobsService);
  private cdr = inject(ChangeDetectorRef);

  jobs: Job[] = [];
  errorMessage: string | null = null;
  loading = false;
  /** Used for skeleton count */
  skeletonItems = [1, 2, 3, 4, 5, 6];

  filterForm: FormGroup = this.fb.group({
    category: [''],
    min_budget: [null],
  });

  ngOnInit() {
    this.loadJobs({});
  }

  loadJobs(filters: { category?: string; min_budget?: number }) {
    this.loading = true;
    this.errorMessage = null;
    this.jobsService.search(filters).subscribe({
      next: (jobs) => {
        this.jobs = jobs;
        this.loading = false;
        this.cdr.detectChanges();
      },
      error: (err: HttpErrorResponse) => {
        this.loading = false;
        this.errorMessage = err.error?.message ?? err.message ?? 'Failed to load jobs';
        this.cdr.detectChanges();
      },
    });
  }

  onSearch() {
    const { category, min_budget } = this.filterForm.value;
    const filters: { category?: string; min_budget?: number } = {};
    if (category) filters.category = category;
    if (min_budget != null && min_budget !== '') filters.min_budget = Number(min_budget);
    this.loadJobs(filters);
  }

  onClear() {
    this.filterForm.reset();
    this.loadJobs({});
  }
}
