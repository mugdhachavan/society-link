import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatSelectModule } from '@angular/material/select';
import { MatSlideToggleChange, MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatTabsModule } from '@angular/material/tabs';
import { PageHeaderComponent } from '../../../layout/components/page-header/page-header';
import { AccountSettingsComponent } from '../../../profile/components/account-settings/account-settings';
import { seedUserProfile } from '../../../profile/profile.mock';
import { ProfilePrivacySettings } from '../../../profile/profile.models';
import { PrivacySettingsComponent } from '../../../profile/components/privacy-settings/privacy-settings';
import { defaultNotificationPreferences } from '../../../notifications/notifications.mock';
import { NotificationPreferenceKey, NotificationPreferences } from '../../../notifications/notifications.models';
import { NotificationSettingsComponent } from '../../../notifications/components/notification-settings/notification-settings';

type GeneralPrefs = {
  appLanguage: 'English' | 'Hindi';
  distanceUnit: 'km' | 'mi';
  compactMode: boolean;
  reduceMotion: boolean;
};

@Component({
  selector: 'app-settings',
  imports: [
    CommonModule,
    MatCardModule,
    MatTabsModule,
    MatButtonModule,
    MatIconModule,
    MatSnackBarModule,
    MatSlideToggleModule,
    MatFormFieldModule,
    MatSelectModule,
    PageHeaderComponent,
    AccountSettingsComponent,
    PrivacySettingsComponent,
    NotificationSettingsComponent
  ],
  templateUrl: './settings.html',
  styleUrl: './settings.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class SettingsComponent {
  private readonly snackBar = inject(MatSnackBar);
  private readonly router = inject(Router);

  readonly title = 'Settings';
  readonly subtitle = 'Account, privacy and preferences (frontend-only).';
  readonly icon = 'settings';

  readonly tabIndex = signal(0);
  readonly privacy = signal<ProfilePrivacySettings>(seedUserProfile().privacy);
  readonly notifPrefs = signal<NotificationPreferences>(defaultNotificationPreferences());
  readonly generalPrefs = signal<GeneralPrefs>({
    appLanguage: 'English',
    distanceUnit: 'km',
    compactMode: false,
    reduceMotion: false
  });

  setPrivacy(next: ProfilePrivacySettings): void {
    this.privacy.set(next);
    this.snackBar.open('Privacy settings updated (mock).', 'OK', { duration: 1200 });
  }

  openNotificationsTab(): void {
    this.tabIndex.set(2);
  }

  updateNotifPrefs(ev: { key: NotificationPreferenceKey; value: boolean }): void {
    this.notifPrefs.set({ ...this.notifPrefs(), [ev.key]: ev.value });
    this.snackBar.open('Notification preferences updated (mock).', 'OK', { duration: 1200 });
  }

  setLanguage(v: GeneralPrefs['appLanguage']): void {
    this.generalPrefs.set({ ...this.generalPrefs(), appLanguage: v });
    this.snackBar.open('Language preference saved (mock).', 'OK', { duration: 1100 });
  }

  setDistanceUnit(v: GeneralPrefs['distanceUnit']): void {
    this.generalPrefs.set({ ...this.generalPrefs(), distanceUnit: v });
    this.snackBar.open('Distance unit saved (mock).', 'OK', { duration: 1100 });
  }

  toggleGeneral<K extends keyof Omit<GeneralPrefs, 'appLanguage' | 'distanceUnit'>>(
    key: K,
    ev: MatSlideToggleChange
  ): void {
    this.generalPrefs.set({ ...this.generalPrefs(), [key]: ev.checked });
    this.snackBar.open('Preference saved (mock).', 'OK', { duration: 1000 });
  }

  changePassword(): void {
    this.snackBar.open('Change password (mock).', 'OK', { duration: 1400 });
  }

  blockedUsers(): void {
    this.snackBar.open('Blocked users (mock).', 'OK', { duration: 1400 });
  }

  deleteAccount(): void {
    this.snackBar.open('Delete account placeholder (mock).', 'OK', { duration: 1600 });
  }

  logout(): void {
    this.snackBar.open('Logged out (mock).', 'OK', { duration: 1400 });
  }

  viewNotificationsPage(): void {
    void this.router.navigateByUrl('/app/notifications');
  }
}

