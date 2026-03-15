import {
  ApplicationRef,
  Component,
  inject,
  NgZone,
  signal,
} from '@angular/core';
import {
  ChildActivationEnd,
  NavigationCancel,
  NavigationEnd,
  NavigationError,
  NavigationStart,
  Router,
  RouterOutlet,
} from '@angular/router';
import { filter } from 'rxjs';
import { NavbarComponent } from './shared/components/navbar/navbar';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, NavbarComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  private router = inject(Router);
  private appRef = inject(ApplicationRef);
  private ngZone = inject(NgZone);

  /** true while a route transition is in progress (guard + chunk + render) */
  navigating = signal(false);

  constructor() {
    let loadingBarTimeout: ReturnType<typeof setTimeout> | null = null;
    const NAV_LOADING_TIMEOUT_MS = 15_000;

    const runTick = () => {
      this.ngZone.run(() => this.appRef.tick());
    };

    this.router.events
      .pipe(
        filter(
          (e) =>
            e instanceof NavigationStart ||
            e instanceof NavigationEnd ||
            e instanceof NavigationCancel ||
            e instanceof NavigationError
        )
      )
      .subscribe((e) => {
        if (e instanceof NavigationStart) {
          this.navigating.set(true);
          loadingBarTimeout = setTimeout(() => {
            this.navigating.set(false);
            runTick();
          }, NAV_LOADING_TIMEOUT_MS);
          return;
        }
        if (loadingBarTimeout) {
          clearTimeout(loadingBarTimeout);
          loadingBarTimeout = null;
        }
        this.navigating.set(false);
        // Force full app change detection so lazy-loaded outlet content renders (Safari/first-nav)
        setTimeout(runTick, 0);
        setTimeout(runTick, 50);
      });

    // After lazy child is attached, run CD again so outlet content paints
    this.router.events
      .pipe(filter((e) => e instanceof ChildActivationEnd))
      .subscribe(() => {
        setTimeout(runTick, 0);
      });
  }
}