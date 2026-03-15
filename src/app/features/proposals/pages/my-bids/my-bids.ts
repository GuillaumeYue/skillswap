import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { HttpErrorResponse } from '@angular/common/http';
import { ProposalsService } from '../../../../core/services/proposals.service';
import { Proposal } from '../../../../core/models/proposal.model';
import { ErrorAlertComponent } from '../../../../shared/components/error-alert/error-alert';

@Component({
  selector: 'app-my-bids',
  imports: [RouterLink, ErrorAlertComponent],
  templateUrl: './my-bids.html',
  styleUrl: './my-bids.scss',
})
export class MyBids implements OnInit {
  private proposalsService = inject(ProposalsService);
  private cdr = inject(ChangeDetectorRef);

  proposals: Proposal[] = [];
  errorMessage: string | null = null;
  loading = true;

  ngOnInit() {
    this.load();
  }

  load() {
    this.loading = true;
    this.errorMessage = null;
    this.proposalsService.myBids().subscribe({
      next: (proposals) => {
        this.proposals = proposals;
        this.loading = false;
        this.cdr.detectChanges();
      },
      error: (err: HttpErrorResponse) => {
        this.loading = false;
        this.errorMessage = err.error?.message ?? err.message ?? 'Failed to load bids';
        this.cdr.detectChanges();
      },
    });
  }

  withdraw(proposalId: string) {
    this.errorMessage = null;
    this.proposalsService.withdraw(proposalId).subscribe({
      next: () => this.load(),
      error: (err: HttpErrorResponse) => {
        this.errorMessage = err.error?.message ?? 'Failed to withdraw proposal';
        this.cdr.detectChanges();
      },
    });
  }
}
