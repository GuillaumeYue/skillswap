import { Component, inject } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  Validators,
  ReactiveFormsModule,
} from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { HttpErrorResponse } from '@angular/common/http';
import { AuthService } from '../../../../core/services/auth.service';
import { ErrorAlertComponent } from '../../../../shared/components/error-alert/error-alert';

@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule, RouterLink, ErrorAlertComponent],
  templateUrl: './register.html',
  styleUrl: './register.scss',
})
export class Register {
  private fb = inject(FormBuilder);
  private authService = inject(AuthService);
  private router = inject(Router);

  form: FormGroup = this.fb.group({
    name: ['', Validators.required],
    username: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]],
    bio: [''],
    skills: [''],
  });

  errorMessage: string | null = null;
  suggestedUsername: string | null = null;
  loading = false;

  onSubmit() {
    if (this.form.invalid) return;
    this.loading = true;
    this.errorMessage = null;
    this.suggestedUsername = null;

    const { name, username, email, password, bio, skills } = this.form.value;
    const skillsArray = skills
      ? skills
          .split(',')
          .map((s: string) => s.trim())
          .filter((s: string) => s.length > 0)
      : [];

    this.authService
      .register({ name, username, email, password, bio, skills: skillsArray })
      .subscribe({
        next: () => {
          this.router.navigate(['/login']);
        },
        error: (err: HttpErrorResponse) => {
          this.loading = false;
          if (err.status === 409 && err.error?.suggested_username) {
            this.suggestedUsername = err.error.suggested_username;
            this.errorMessage =
              err.error?.message ?? 'Username already taken.';
          } else {
            this.errorMessage =
              err.error?.message ?? err.message ?? 'Registration failed';
          }
        },
      });
  }
}
