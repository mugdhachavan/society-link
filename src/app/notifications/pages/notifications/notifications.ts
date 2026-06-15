import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { PageHeaderComponent } from '../../../layout/components/page-header/page-header';
import { defaultNotificationPreferences, seedNotifications } from '../../notifications.mock';
import {
  AppNotification,
  NotificationFilter,
  NotificationPreferenceKey,
  NotificationPreferences
} from '../../notifications.models';
import { NotificationFilterComponent } from '../../components/notification-filter/notification-filter';
import { NotificationCardComponent } from '../../components/notification-card/notification-card';
import { NotificationSettingsComponent } from '../../components/notification-settings/notification-settings';

@Component({
  selector: 'app-notifications',
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatSnackBarModule,
    PageHeaderComponent,
    NotificationFilterComponent,
    NotificationCardComponent,
    NotificationSettingsComponent
  ],
  templateUrl: './notifications.html',
  styleUrl: './notifications.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class NotificationsComponent {
  private readonly snackBar = inject(MatSnackBar);
  private readonly router = inject(Router);

  readonly title = 'Notifications';
  readonly subtitle = 'Comments, requests, alerts, announcements and reminders (frontend-only).';
  readonly icon = 'notifications';

  readonly filter = signal<NotificationFilter>('All');
  readonly prefs = signal<NotificationPreferences>(defaultNotificationPreferences());
  readonly notifications = signal<AppNotification[]>(seedNotifications());

  readonly unreadCount = computed(() => this.notifications().filter((n) => !n.read).length);

  readonly filtered = computed(() => {
    const f = this.filter();
    const p = this.prefs();

    return this.notifications()
      .filter((n) => allowedByPrefs(n, p))
      .filter((n) => {
        if (f === 'All') return true;
        if (f === 'Unread') return !n.read;
        if (f === 'Alerts') return n.group === 'Alerts';
        if (f === 'Activity') return n.group === 'Activity';
        if (f === 'Society') return n.group === 'Society';
        if (f === 'Business') return n.group === 'Business';
        if (f === 'Marketplace') return n.group === 'Marketplace';
        return n.group === 'Recommendations';
      })
      .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
  });

  setFilter(f: NotificationFilter): void {
    this.filter.set(f);
  }

  markRead(id: string): void {
    this.notifications.set(this.notifications().map((n) => (n.id === id ? { ...n, read: true } : n)));
  }

  markAllRead(): void {
    this.notifications.set(this.notifications().map((n) => ({ ...n, read: true })));
    this.snackBar.open('All notifications marked as read (mock).', 'OK', { duration: 1600 });
  }

  updatePrefs(ev: { key: NotificationPreferenceKey; value: boolean }): void {
    this.prefs.set({ ...this.prefs(), [ev.key]: ev.value });
    this.snackBar.open('Preferences updated (mock).', 'OK', { duration: 1300 });
  }

  onAction(id: string): void {
    const n = this.notifications().find((x) => x.id === id);
    if (!n) return;
    this.markRead(id);

    if (n.actionRoute) {
      this.snackBar.open(`${n.actionLabel ?? 'Action'} (mock).`, 'OK', { duration: 1200 });
      void this.router.navigateByUrl(n.actionRoute);
      return;
    }

    this.snackBar.open(`${n.actionLabel ?? 'Action'} (mock).`, 'OK', { duration: 1400 });
  }
}

function allowedByPrefs(n: AppNotification, p: NotificationPreferences): boolean {
  if (n.type === 'Activity join request') return p.activityRequests;
  if (n.type === 'Business enquiry') return p.businessEnquiries;
  if (n.type === 'Society announcement') return p.societyAnnouncements;
  if (n.type === 'Emergency alert') return p.emergencyAlerts;
  if (n.type === 'Event reminder') return p.eventReminders;
  if (n.type === 'Marketplace message') return p.marketplaceMessages;
  if (n.type === 'Recommendation reply') return p.recommendationReplies;
  return true;
}

