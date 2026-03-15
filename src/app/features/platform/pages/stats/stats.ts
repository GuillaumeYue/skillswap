import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { PlatformService } from '../../../../core/services/platform.service';
import { PlatformStats } from '../../../../core/models/platform-stats.model';
import { ErrorAlertComponent } from '../../../../shared/components/error-alert/error-alert';
import { DecimalPipe, CurrencyPipe } from '@angular/common';

@Component({
  selector: 'app-stats',
  imports: [ErrorAlertComponent, DecimalPipe, CurrencyPipe],
  templateUrl: './stats.html',
  styleUrl: './stats.scss',
})
export class Stats implements OnInit {
  private platformService = inject(PlatformService);
  private cdr = inject(ChangeDetectorRef);

  stats: PlatformStats | null = null;
  errorMessage: string | null = null;
  loading = true;

  ngOnInit() {
    this.platformService.getStats().subscribe({
      next: (stats) => {
        this.stats = stats;
        this.loading = false;
        this.cdr.detectChanges();
      },
      error: (err: HttpErrorResponse) => {
        this.loading = false;
        this.errorMessage = err.error?.message ?? err.message ?? 'Failed to load stats';
        this.cdr.detectChanges();
      },
    });
  }
}
