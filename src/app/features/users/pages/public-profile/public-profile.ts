import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { HttpErrorResponse } from '@angular/common/http';
import { UsersService } from '../../../../core/services/users.service';
import { ReviewsService } from '../../../../core/services/reviews.service';
import { User } from '../../../../core/models/user.model';
import { Review } from '../../../../core/models/review.model';
import { ErrorAlertComponent } from '../../../../shared/components/error-alert/error-alert';
import { DecimalPipe } from '@angular/common';

@Component({
  selector: 'app-public-profile',
  imports: [RouterLink, ErrorAlertComponent, DecimalPipe],
  templateUrl: './public-profile.html',
  styleUrl: './public-profile.scss',
})
export class PublicProfile implements OnInit {
  private route = inject(ActivatedRoute);
  private usersService = inject(UsersService);
  private reviewsService = inject(ReviewsService);
  private cdr = inject(ChangeDetectorRef);

  user: User | null = null;
  reviews: Review[] = [];
  errorMessage: string | null = null;
  loading = true;

  ngOnInit() {
    const username = this.route.snapshot.params['username'];
    this.usersService.getByUsername(username).subscribe({
      next: (user) => {
        this.user = user;
        this.loading = false;
        this.cdr.detectChanges();
        this.reviewsService.getForUser(user.id).subscribe({
          next: (reviews) => {
            this.reviews = reviews;
            this.cdr.detectChanges();
          },
          error: () => {},
        });
      },
      error: (err: HttpErrorResponse) => {
        this.loading = false;
        this.errorMessage = err.error?.message ?? err.message ?? 'User not found';
        this.cdr.detectChanges();
      },
    });
  }
}
