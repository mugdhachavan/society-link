import { AsyncPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, ViewChild, inject } from '@angular/core';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { BreakpointObserver, Breakpoints } from '@angular/cdk/layout';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSidenav, MatSidenavModule } from '@angular/material/sidenav';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { combineLatest, filter, map, shareReplay, startWith } from 'rxjs';
import { AppRole } from '../constants/navigation.constants';
import { HeaderComponent } from '../components/header/header';
import { RightSuggestionPanelComponent } from '../components/right-suggestion-panel/right-suggestion-panel';
import { SidebarComponent } from '../components/sidebar/sidebar';
import { AuthService } from '../../auth/services/auth.service';

@Component({
  selector: 'app-main-layout',
  imports: [
    AsyncPipe,
    RouterOutlet,
    MatButtonModule,
    MatIconModule,
    MatSidenavModule,
    MatSnackBarModule,
    HeaderComponent,
    SidebarComponent,
    RightSuggestionPanelComponent,
  ],
  templateUrl: './main-layout.html',
  styleUrl: './main-layout.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class MainLayoutComponent {
  private readonly breakpoints = inject(BreakpointObserver);
  private readonly snackBar = inject(MatSnackBar);
  private readonly router = inject(Router);
  private readonly auth = inject(AuthService);

  sidenavOpened = false;

  get currentRole(): AppRole {
    return this.auth.currentRole();
  }

  readonly isMobile$ = this.breakpoints
    .observe([Breakpoints.HandsetPortrait, '(max-width: 425px)'])
    .pipe(
      map((r) => r.matches),
      shareReplay({ bufferSize: 1, refCount: true })
    );

  readonly isTablet$ = this.breakpoints
    .observe([Breakpoints.Handset, '(max-width: 768px)'])
    .pipe(
      map((r) => r.matches),
      shareReplay({ bufferSize: 1, refCount: true })
    );

  private readonly isFeedRoute$ = this.router.events.pipe(
    filter((e): e is NavigationEnd => e instanceof NavigationEnd),
    startWith(null),
    map(() => this.router.url.startsWith('/app/feed')),
    shareReplay({ bufferSize: 1, refCount: true })
  );

  readonly showRightPanel$ = combineLatest([
    this.breakpoints.observe(['(min-width: 769px)']).pipe(map((r) => r.matches)),
    this.isFeedRoute$
  ]).pipe(
    map(([wide, isFeed]) => wide && isFeed),
    shareReplay({ bufferSize: 1, refCount: true })
  );

  readonly collapsedSidebar$ = this.breakpoints
    // Collapse only in "side" mode ranges; on handset/overlay widths we want labels visible.
    .observe(['(min-width: 769px) and (max-width: 1023px)'])
    .pipe(
      map((r) => r.matches),
      shareReplay({ bufferSize: 1, refCount: true })
    );

  @ViewChild('sidenav') sidenav?: MatSidenav;

  onSidenavOpenedChange(opened: boolean): void {
    this.sidenavOpened = opened;
  }

  toggleMenu(): void {
    void this.sidenav?.toggle();
  }

  onSearch(q: string): void {
    if (!q) return;
    this.snackBar.open(`Search: "${q}" (dummy)`, 'OK', { duration: 1800 });
  }

  onLogout(): void {
    this.auth.logout();
    this.snackBar.open('Logged out (dummy).', 'OK', { duration: 1500 });
    void this.router.navigateByUrl('/');
  }

  onSwitchRole(): void {
    const next: AppRole =
      this.currentRole === 'resident'
        ? 'business'
        : this.currentRole === 'business'
          ? 'societyAdmin'
          : this.currentRole === 'societyAdmin'
            ? 'admin'
            : 'resident';

    this.auth.setRole(next);
    this.snackBar.open(`Role switched to "${next}" (dummy).`, 'OK', { duration: 1600 });
  }
}
