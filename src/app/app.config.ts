import { ApplicationConfig, APP_INITIALIZER, provideBrowserGlobalErrorListeners } from '@angular/core';
import { PreloadAllModules, provideRouter, withPreloading } from '@angular/router';
import { provideHttpClient, withInterceptors } from '@angular/common/http';

import { routes } from './app.routes';
import { authInterceptor } from './core/interceptors/auth.interceptor';
import { unauthorizedInterceptor } from './core/interceptors/unauthorized.interceptor';
import { AuthService } from './core/services/auth.service';
import { TokenService } from './core/services/token.service';

function initAuth(authService: AuthService, tokenService: TokenService) {
  return () => {
    if (!tokenService.isLoggedIn()) {
      authService.isReady$.next(true);
      return Promise.resolve();
    }
    // Load user in background — don't block app bootstrap
    authService.loadCurrentUser().subscribe({ next: () => {}, error: () => {} });
    return Promise.resolve();
  };
}

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes, withPreloading(PreloadAllModules)),
    provideHttpClient(withInterceptors([authInterceptor, unauthorizedInterceptor])),
    {
      provide: APP_INITIALIZER,
      useFactory: initAuth,
      deps: [AuthService, TokenService],
      multi: true,
    },
  ],
};
