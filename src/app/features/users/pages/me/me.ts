import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { HttpErrorResponse } from '@angular/common/http';
import { DecimalPipe } from '@angular/common';
import { UsersService } from '../../../../core/services/users.service';
import { AuthService } from '../../../../core/services/auth.service';
import { User } from '../../../../core/models/user.model';
import { ErrorAlertComponent } from '../../../../shared/components/error-alert/error-alert';

@Component({
  selector: 'app-me',
  imports: [RouterLink, ErrorAlertComponent, DecimalPipe],
  templateUrl: './me.html',
  styleUrl: './me.scss',
})
export class Me implements OnInit {
  private usersService = inject(UsersService);
  private authService = inject(AuthService);
  private cdr = inject(ChangeDetectorRef);

  user: User | null = null;
  errorMessage: string | null = null;
  loading = true;

  ngOnInit() {
    // Use cached user if available to avoid an extra network call
    const cached = this.authService.currentUser$.value;
    if (cached) {
      this.user = cached;
      this.loading = false;
      this.cdr.detectChanges();
      return;
    }

    this.usersService.getMe().subscribe({
      next: (user) => {
        this.user = user;
        this.authService.currentUser$.next(user);
        this.loading = false;
        this.cdr.detectChanges();
      },
      error: (err: HttpErrorResponse) => {
        this.loading = false;
        this.errorMessage = err.error?.message ?? err.message ?? 'Failed to load profile';
        this.cdr.detectChanges();
      },
    });
  }
}