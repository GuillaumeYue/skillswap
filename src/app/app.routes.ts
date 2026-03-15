import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth-guard';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'login' },
  {
    path: 'login',
    loadComponent: () =>
      import('./features/auth/pages/login/login').then((m) => m.Login),
  },
  {
    path: 'register',
    loadComponent: () =>
      import('./features/auth/pages/register/register').then(
        (m) => m.Register
      ),
  },
  {
    path: '',
    canActivate: [authGuard],
    children: [
      {
        path: 'jobs',
        loadComponent: () =>
          import('./features/jobs/pages/job-search/job-search').then(
            (m) => m.JobSearch
          ),
      },
      {
        path: 'jobs/create',
        loadComponent: () =>
          import('./features/jobs/pages/job-create/job-create').then(
            (m) => m.JobCreate
          ),
      },
      {
        path: 'jobs/my-postings',
        loadComponent: () =>
          import('./features/jobs/pages/my-postings/my-postings').then(
            (m) => m.MyPostings
          ),
      },
      {
        path: 'jobs/:id',
        loadComponent: () =>
          import('./features/jobs/pages/job-detail/job-detail').then(
            (m) => m.JobDetail
          ),
      },
      {
        path: 'proposals/my-bids',
        loadComponent: () =>
          import('./features/proposals/pages/my-bids/my-bids').then(
            (m) => m.MyBids
          ),
      },
      {
        path: 'profile',
        loadComponent: () =>
          import('./features/users/pages/me/me').then((m) => m.Me),
      },
      {
        path: 'users/:username',
        loadComponent: () =>
          import(
            './features/users/pages/public-profile/public-profile'
          ).then((m) => m.PublicProfile),
      },
      {
        path: 'stats',
        loadComponent: () =>
          import('./features/platform/pages/stats/stats').then(
            (m) => m.Stats
          ),
      },
    ],
  },
  { path: '**', redirectTo: 'login' },
];
