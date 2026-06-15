import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTabsModule } from '@angular/material/tabs';
import { MatBadgeModule } from '@angular/material/badge';
import { NotificationFilter } from '../../notifications.models';

@Component({
  selector: 'app-notification-filter',
  imports: [CommonModule, MatTabsModule, MatBadgeModule],
  templateUrl: './notification-filter.html',
  styleUrl: './notification-filter.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class NotificationFilterComponent {
  @Input({ required: true }) active: NotificationFilter = 'All';
  @Input() unreadCount = 0;

  @Output() activeChange = new EventEmitter<NotificationFilter>();

  readonly tabs: NotificationFilter[] = [
    'All',
    'Unread',
    'Alerts',
    'Activity',
    'Society',
    'Business',
    'Marketplace',
    'Recommendations'
  ];

  selectedIndex(): number {
    return Math.max(0, this.tabs.indexOf(this.active));
  }

  onIndexChange(i: number): void {
    const next = this.tabs[i] ?? 'All';
    this.activeChange.emit(next);
  }
}

