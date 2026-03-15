import { Component, inject } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  Validators,
  ReactiveFormsModule,
} from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { HttpErrorResponse } from '@angular/common/http';
import { JobsService } from '../../../../core/services/jobs.service';
import { ErrorAlertComponent } from '../../../../shared/components/error-alert/error-alert';

@Component({
  selector: 'app-job-create',
  imports: [ReactiveFormsModule, RouterLink, ErrorAlertComponent],
  templateUrl: './job-create.html',
  styleUrl: './job-create.scss',
})
export class JobCreate {
  private fb = inject(FormBuilder);
  private jobsService = inject(JobsService);
  private router = inject(Router);

  form: FormGroup = this.fb.group({
    title: ['', Validators.required],
    description: ['', Validators.required],
    budget: [null, [Validators.required, Validators.min(1)]],
    category: ['', Validators.required],
  });

  errorMessage: string | null = null;
  loading = false;

  onSubmit() {
    if (this.form.invalid) return;
    this.loading = true;
    this.errorMessage = null;

    const { title, description, budget, category } = this.form.value;
    this.jobsService.create({ title, description, budget: Number(budget), category }).subscribe({
      next: () => this.router.navigate(['/jobs/my-postings']),
      error: (err: HttpErrorResponse) => {
        this.loading = false;
        this.errorMessage = err.error?.message ?? err.message ?? 'Failed to create job';
      },
    });
  }
}
