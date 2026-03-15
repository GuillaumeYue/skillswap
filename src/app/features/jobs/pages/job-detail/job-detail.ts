import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  Validators,
  ReactiveFormsModule,
} from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { HttpErrorResponse } from '@angular/common/http';
import { JobsService } from '../../../../core/services/jobs.service';
import { ProposalsService } from '../../../../core/services/proposals.service';
import { ReviewsService } from '../../../../core/services/reviews.service';
import { AuthService } from '../../../../core/services/auth.service';
import { Job } from '../../../../core/models/job.model';
import { Proposal } from '../../../../core/models/proposal.model';
import { User } from '../../../../core/models/user.model';
import { ErrorAlertComponent } from '../../../../shared/components/error-alert/error-alert';

@Component({
  selector: 'app-job-detail',
  imports: [ReactiveFormsModule, RouterLink, ErrorAlertComponent],
  templateUrl: './job-detail.html',
  styleUrl: './job-detail.scss',
})
export class JobDetail implements OnInit {
  private route = inject(ActivatedRoute);
  private jobsService = inject(JobsService);
  private proposalsService = inject(ProposalsService);
  private reviewsService = inject(ReviewsService);
  private authService = inject(AuthService);
  private fb = inject(FormBuilder);
  private cdr = inject(ChangeDetectorRef);

  job: Job | null = null;
  proposals: Proposal[] = [];
  currentUser: User | null = null;
  errorMessage: string | null = null;
  proposalError: string | null = null;
  proposalSuccessMessage: string | null = null;
  reviewError: string | null = null;
  loading = true;
  proposalLoading = false;
  reviewLoading = false;
  reviewSubmitted = false;
  showReviewForm = false;
  reviewTargetId = '';

  proposalForm: FormGroup = this.fb.group({
    price: [null, [Validators.required, Validators.min(1)]],
    cover_letter: [''],
  });

  reviewForm: FormGroup = this.fb.group({
    rating: [null, [Validators.required, Validators.min(1), Validators.max(5)]],
    comment: [''],
  });

  ngOnInit() {
    // APP_INITIALIZER guarantees currentUser$ is populated before routing starts
    this.currentUser = this.authService.currentUser$.value;
    const id = this.route.snapshot.params['id'];
    this.loadJob(id);
  }

  loadJob(id: string) {
    this.loading = true;
    this.errorMessage = null;
    this.jobsService.getById(id).subscribe({
      next: (job) => {
        this.job = job;
        this.loading = false;
        this.cdr.detectChanges();
        if (this.isOwner) {
          this.loadProposals(id);
        }
      },
      error: (err: HttpErrorResponse) => {
        this.loading = false;
        this.errorMessage = err.error?.message ?? err.message ?? 'Failed to load job';
        this.cdr.detectChanges();
      },
    });
  }

  loadProposals(jobId: string) {
    this.proposalsService.getForJob(jobId).subscribe({
      next: (proposals) => {
        this.proposals = proposals;
        this.cdr.detectChanges();
      },
      error: (err: HttpErrorResponse) => {
        this.proposalError = err.error?.message ?? 'Failed to load proposals';
        this.cdr.detectChanges();
      },
    });
  }

  get isOwner(): boolean {
    return !!this.currentUser && !!this.job && this.currentUser.id === this.job.owner_id;
  }

  get isFreelancer(): boolean {
    return !!this.currentUser && !!this.job && this.currentUser.id === this.job.freelancer_id;
  }

  submitProposal() {
    if (this.proposalForm.invalid || !this.job) return;
    this.proposalLoading = true;
    this.proposalError = null;
    this.proposalSuccessMessage = null;
    const { price, cover_letter } = this.proposalForm.value;
    const letter = (cover_letter ?? '').trim();
    this.proposalsService.submit(this.job.id, {
      price: Number(price),
      // Backend may require non-empty string; send placeholder when user leaves it blank
      cover_letter: letter || '—',
    }).subscribe({
      next: () => {
        this.proposalLoading = false;
        this.proposalForm.reset();
        this.proposalError = null;
        this.proposalSuccessMessage = 'Proposal submitted successfully!';
        this.cdr.detectChanges();
        setTimeout(() => {
          this.proposalSuccessMessage = null;
          this.cdr.detectChanges();
        }, 5000);
      },
      error: (err: HttpErrorResponse) => {
        this.proposalLoading = false;
        this.proposalError = err.error?.message ?? 'Failed to submit proposal';
        this.proposalSuccessMessage = null;
        this.cdr.detectChanges();
      },
    });
  }

  acceptProposal(proposalId: string) {
    this.proposalError = null;
    this.proposalsService.accept(proposalId).subscribe({
      next: () => {
        if (this.job) this.loadJob(this.job.id);
        this.cdr.detectChanges();
      },
      error: (err: HttpErrorResponse) => {
        this.proposalError = err.error?.message ?? 'Failed to accept proposal';
        this.cdr.detectChanges();
      },
    });
  }

  markComplete() {
    if (!this.job) return;
    this.errorMessage = null;
    this.jobsService.complete(this.job.id).subscribe({
      next: (job) => {
        this.job = job;
        this.cdr.detectChanges();
      },
      error: (err: HttpErrorResponse) => {
        this.errorMessage = err.error?.message ?? 'Failed to mark as complete';
        this.cdr.detectChanges();
      },
    });
  }

  openReviewForm() {
    if (!this.job || !this.currentUser) return;
    this.reviewTargetId = this.isOwner
      ? (this.job.freelancer_id ?? '')
      : this.job.owner_id;
    this.showReviewForm = true;
  }

  submitReview() {
    if (this.reviewForm.invalid || !this.job) return;
    this.reviewLoading = true;
    this.reviewError = null;
    const { rating, comment } = this.reviewForm.value;
    this.reviewsService
      .submit(this.job.id, { target_id: this.reviewTargetId, rating: Number(rating), comment })
      .subscribe({
        next: () => {
          this.reviewLoading = false;
          this.reviewSubmitted = true;
          this.showReviewForm = false;
          this.cdr.detectChanges();
        },
        error: (err: HttpErrorResponse) => {
          this.reviewLoading = false;
          this.reviewError = err.error?.message ?? 'Failed to submit review';
          this.cdr.detectChanges();
        },
      });
  }
}