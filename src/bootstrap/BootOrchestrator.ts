import { Subscription, firstValueFrom, of } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { environment } from '../config/environment.ts';
import { AuthService } from '../majom-wrapper/data-access/auth-service.ts';
import { HttpInterceptorClient } from '../majom-wrapper/data-access/http-interceptor.ts';
import { UserApiService } from '../majom-wrapper/data-access/user-api-service.ts';
import { WallpaperApiService } from '../majom-wrapper/data-access/wallpaper-api-service.ts';
import {
  authFlowService,
  type LogoutRequest,
} from '../features/canvas/ui/auth/authFlowService.ts';
import { LoadingScreen } from '../features/canvas/ui/components/LoadingScreen.ts';
import { WallpaperService } from '../features/shell/services/WallpaperService.ts';
import {
  clearUserPreferences,
  initializeUserPreferences,
  refreshUserPreferencesFromServer,
} from '../features/shell/services/UserPreferencesService.ts';
import { notify } from '../ui-lib/src/services/NotificationService.ts';
import type { BootEvent, BootState } from './BootState.ts';
import { nextBootState } from './BootStateMachine.ts';
import { GlobalAppHeader } from './GlobalAppHeader.ts';
import { PublicLandingPage } from './PublicLandingPage.ts';
import type { RuntimeHost } from './RuntimeHost.ts';
import {
  createAppRuntime,
  readThemePreference,
  ThemeDomBinding,
  type AppRuntime,
} from '../app-runtime/index.ts';

type AuthenticatedWorkspaceRuntime = {
  globalHeader: GlobalAppHeader;
  runtimeHost: RuntimeHost;
};

export class BootOrchestrator {
  private readonly runtime: AppRuntime;
  private readonly i18n: AppRuntime['i18n'];
  private readonly themeDomBinding: ThemeDomBinding;
  private readonly authService = new AuthService();
  private readonly http = new HttpInterceptorClient(environment.apiUrl);
  private readonly userApi = new UserApiService(this.http);
  private readonly wallpaperService = new WallpaperService(
    new WallpaperApiService(this.http)
  );
  private readonly landingPage: PublicLandingPage;
  private readonly loadingScreen: LoadingScreen;
  private readonly minLoadingScreenMs: number;
  private logoutSubscription: Subscription | null = null;
  private loginSubscription: Subscription | null = null;
  private accountSwitchSubscription: Subscription | null = null;
  private readonly windowFocusHandler: () => void;
  private readonly visibilityChangeHandler: () => void;
  private state: BootState = 'checking_session';
  private bootInFlight = false;
  private logoutInProgress = false;
  private sessionRestoreFailureHandled = false;
  private authenticatedRuntime: AuthenticatedWorkspaceRuntime | null = null;
  private authenticatedRuntimePromise: Promise<AuthenticatedWorkspaceRuntime> | null =
    null;

  constructor() {
    this.runtime = createAppRuntime({
      initialThemePreference: readThemePreference(),
    });
    this.i18n = this.runtime.i18n;
    this.themeDomBinding = new ThemeDomBinding(this.runtime);
    this.themeDomBinding.mount();

    this.landingPage = new PublicLandingPage({
      onSignIn: () => this.beginLogin(),
    });
    this.loadingScreen = new LoadingScreen({ runtime: this.runtime });
    this.minLoadingScreenMs = this.resolveMinLoadingScreenDuration();
    this.windowFocusHandler = () => {
      void this.refreshUserPreferences();
    };
    this.visibilityChangeHandler = () => {
      if (document.visibilityState !== 'visible') return;
      void this.refreshUserPreferences();
    };
  }

  public start(): void {
    this.bindAuthFlow();
    window.addEventListener('focus', this.windowFocusHandler);
    document.addEventListener('visibilitychange', this.visibilityChangeHandler);
    this.dispatch('app_start');

    if (!this.authService.hasSessionRestoreHint()) {
      this.dispatch('session_missing');
      this.render();
      return;
    }

    this.render();
    void this.restoreSessionAndBoot();
  }

  private bindAuthFlow(): void {
    this.logoutSubscription = authFlowService.logoutRequests$.subscribe(
      (request) => {
        this.handleLogoutRequest(request);
      }
    );
    this.loginSubscription = authFlowService.loginRequests$.subscribe(() => {
      if (this.authService.isLoggedIn()) return;
      this.beginLogin();
    });
    this.accountSwitchSubscription =
      authFlowService.accountSwitchRequests$.subscribe(() => {
        if (!this.authService.isLoggedIn()) return;
        this.beginAccountSwitch();
      });
  }

  private dispatch(event: BootEvent): void {
    this.state = nextBootState(this.state, event);
  }

  private render(): void {
    const authenticatedRuntime = this.authenticatedRuntime;

    if (this.state === 'checking_session') {
      document.documentElement.setAttribute(
        'data-majom-auth-restore',
        'pending'
      );
      authenticatedRuntime?.globalHeader.unmount();
      authenticatedRuntime?.runtimeHost.hideCanvas();
      this.landingPage.hide();
      this.loadingScreen.showLoading((i18n) => i18n.t('loading.fetchingData'));
      return;
    }

    document.documentElement.removeAttribute('data-majom-auth-restore');

    if (this.state === 'landing') {
      authenticatedRuntime?.globalHeader.unmount();
      authenticatedRuntime?.runtimeHost.hideCanvas();
      this.loadingScreen.hide();
      this.landingPage.show();
      return;
    }

    if (this.state === 'login_required') {
      authenticatedRuntime?.globalHeader.unmount();
      authenticatedRuntime?.runtimeHost.hideCanvas();
      this.landingPage.hide();
      this.loadingScreen.showLoading((i18n) => i18n.t('loading.fetchingData'));
      return;
    }

    if (this.state === 'booting') {
      authenticatedRuntime?.globalHeader.unmount();
      authenticatedRuntime?.runtimeHost.hideCanvas();
      this.landingPage.hide();
      this.loadingScreen.showLoading((i18n) => i18n.t('loading.fetchingData'));
      return;
    }

    if (this.state === 'boot_error') {
      authenticatedRuntime?.globalHeader.unmount();
      authenticatedRuntime?.runtimeHost.hideCanvas();
      this.landingPage.hide();
      this.loadingScreen.showError(
        (i18n) => i18n.t('loading.canvasFailed'),
        () => {
          void this.retryBoot();
        }
      );
      return;
    }

    this.landingPage.hide();
    this.loadingScreen.hide();
    authenticatedRuntime?.globalHeader.mount(document.body);
    authenticatedRuntime?.runtimeHost.showCanvas();
  }

  private async restoreSessionAndBoot(): Promise<void> {
    try {
      const sessionFound = await this.authService.restoreSession();
      if (!sessionFound) {
        this.dispatch('session_missing');
        this.render();
        return;
      }
      this.sessionRestoreFailureHandled = false;
      this.dispatch('session_found');
      this.render();
      await this.bootstrapRuntime();
    } catch (error) {
      console.error('Failed to restore the browser session.', error);
      this.handleSessionRestoreFailure();
    }
  }

  private beginLogin(): void {
    if (this.authService.isLoggedIn()) return;
    this.dispatch('sign_in_requested');
    this.render();
    this.authService.startLogin();
  }

  private beginAccountSwitch(): void {
    if (!this.authService.isLoggedIn()) return;
    this.authService.startLogin({ switchAccount: true });
  }

  private async retryBoot(): Promise<void> {
    if (!this.authService.isLoggedIn()) {
      this.dispatch('session_missing');
      this.render();
      return;
    }
    this.dispatch('retry');
    this.render();
    await this.bootstrapRuntime();
  }

  private async bootstrapRuntime(): Promise<void> {
    if (this.bootInFlight) return;
    if (this.state !== 'booting') return;
    this.bootInFlight = true;
    const startedAt = Date.now();
    try {
      const { runtimeHost } = await this.ensureAuthenticatedRuntime();
      await this.initializeUserSessionContext();
      await runtimeHost.start();
      this.dispatch('boot_succeeded');
    } catch (error) {
      console.error('Failed to initialize authenticated app session.', error);
      if (this.sessionRestoreFailureHandled || !this.authService.isLoggedIn()) {
        this.handleSessionRestoreFailure();
      } else {
        this.dispatch('boot_failed');
      }
    } finally {
      const elapsedMs = Date.now() - startedAt;
      const remainingMs = this.minLoadingScreenMs - elapsedMs;
      if (remainingMs > 0) {
        await new Promise<void>((resolve) =>
          window.setTimeout(resolve, remainingMs)
        );
      }
      this.bootInFlight = false;
      this.render();
    }
  }

  /**
   * Keeps the authenticated canvas graph out of the anonymous landing bundle.
   * BootOrchestrator remains the only owner of the landing/login/ready states.
   */
  private async ensureAuthenticatedRuntime(): Promise<AuthenticatedWorkspaceRuntime> {
    if (this.authenticatedRuntime) return this.authenticatedRuntime;

    if (!this.authenticatedRuntimePromise) {
      this.authenticatedRuntimePromise = import('./RuntimeHost.ts')
        .then(({ RuntimeHost }) => {
          const authenticatedRuntime = {
            globalHeader: new GlobalAppHeader(this.runtime),
            runtimeHost: new RuntimeHost(this.wallpaperService, this.runtime, {
              userApiService: this.userApi,
            }),
          };
          this.authenticatedRuntime = authenticatedRuntime;
          return authenticatedRuntime;
        })
        .catch((error: unknown) => {
          this.authenticatedRuntimePromise = null;
          throw error;
        });
    }

    return this.authenticatedRuntimePromise;
  }

  private async initializeUserSessionContext(): Promise<void> {
    const profilePromise = firstValueFrom(this.userApi.getUser());
    const wallpaperListPromise = firstValueFrom(
      this.wallpaperService.loadWallpaperList().pipe(
        catchError((error: unknown) => {
          console.warn('Wallpaper list failed to load.', error);
          return of([]);
        })
      )
    );
    const [user] = await Promise.all([profilePromise, wallpaperListPromise]);
    const hydratedUser = await initializeUserPreferences({
      user,
      userApiService: this.userApi,
    });
    this.runtime.setLocale(hydratedUser.language || this.i18n.getLocale());
    this.wallpaperService.applyUserWallpaper(hydratedUser);
  }

  private async handleHardLogout(): Promise<void> {
    if (this.logoutInProgress) return;
    this.logoutInProgress = true;
    window.removeEventListener('focus', this.windowFocusHandler);
    document.removeEventListener(
      'visibilitychange',
      this.visibilityChangeHandler
    );
    this.dispatch('logout');
    clearUserPreferences();
    this.themeDomBinding.dispose();
    this.authenticatedRuntime?.runtimeHost.dispose();
    this.authenticatedRuntime?.globalHeader.unmount();
    this.render();
    try {
      await this.authService.logout();
    } finally {
      window.location.reload();
    }
  }

  private handleLogoutRequest(request: LogoutRequest): void {
    if (request.reason === 'manual') {
      void this.handleHardLogout();
      return;
    }

    this.handleSessionRestoreFailure();
  }

  private handleSessionRestoreFailure(): void {
    if (this.sessionRestoreFailureHandled) return;

    this.sessionRestoreFailureHandled = true;
    this.authService.clearSession();
    clearUserPreferences();
    this.dispatch('session_restore_failed');
    this.render();
    notify(this.i18n.t('auth.sessionExpired'), 'error');
  }

  private async refreshUserPreferences(): Promise<void> {
    if (!this.authService.isLoggedIn()) return;
    const user = await refreshUserPreferencesFromServer();
    if (!user) return;
    this.runtime.setLocale(user.language || this.i18n.getLocale());
    this.wallpaperService.applyUserWallpaper(user);
  }

  private resolveMinLoadingScreenDuration(): number {
    if (typeof window === 'undefined') return 1800;
    if (typeof window.matchMedia !== 'function') return 1800;
    return window.matchMedia('(pointer: coarse), (max-width: 640px)').matches
      ? 900
      : 1800;
  }
}
