import { Injectable } from '@angular/core';
import { PreloadingStrategy, Route } from '@angular/router';
import { Observable, of, timer } from 'rxjs';
import { switchMap } from 'rxjs/operators';

/** Preload job-related and other critical routes immediately; rest after a short delay. */
@Injectable({ providedIn: 'root' })
export class PreloadJobsStrategy implements PreloadingStrategy {
  preload(route: Route, load: () => Observable<unknown>): Observable<unknown> {
    const path = (route.path ?? '').toString();
    const critical =
      path.startsWith('jobs') ||
      path === 'profile' ||
      path === 'proposals/my-bids' ||
      path === 'stats';
    if (critical) {
      return load();
    }
    return timer(1200).pipe(switchMap(() => load()));
  }
}
