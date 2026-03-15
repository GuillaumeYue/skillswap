import { Component, inject, OnInit } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  Validators,
  ReactiveFormsModule,
} from '@angular/forms';
import { Router, RouterLink, ActivatedRoute } from '@angular/router';
import { HttpErrorResponse } from '@angular/common/http';
import { AuthService } from '../../../../core/services/auth.service';
import { ErrorAlertComponent } from '../../../../shared/components/error-alert/error-alert';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, RouterLink, ErrorAlertComponent],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login implements OnInit {
  private fb = inject(FormBuilder);
  private authService = inject(AuthService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  form: FormGroup = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', Validators.required],
  });

  errorMessage: string | null = null;
  sessionExpired = false;
  loading = false;

  ngOnInit() {
    this.sessionExpired =
      this.route.snapshot.queryParams['reason'] === '401';
  }

  onSubmit() {
    if (this.form.invalid) return;
    this.loading = true;
    this.errorMessage = null;

    const { email, password } = this.form.value;
    this.authService.login(email, password).subscribe({
      next: () => {
        this.authService.loadCurrentUser().subscribe({
          next: () => this.router.navigate(['/jobs']),
          error: () => this.router.navigate(['/jobs']),
        });
      },
      error: (err: HttpErrorResponse) => {
        this.loading = false;
        this.errorMessage =
          err.error?.message ?? err.message ?? 'Login failed';
      },
    });
  }
}
