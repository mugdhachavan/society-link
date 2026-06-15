import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { PageHeaderComponent } from '../../../layout/components/page-header/page-header';
import { AdminStatCardComponent } from '../../components/admin-stat-card/admin-stat-card';

@Component({
  selector: 'app-admin-analytics',
  imports: [CommonModule, MatCardModule, MatIconModule, PageHeaderComponent, AdminStatCardComponent],
  templateUrl: './admin-analytics.html',
  styleUrl: './admin-analytics.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class AdminAnalyticsComponent {
  readonly title = 'Analytics';
  readonly subtitle = 'Platform insights (mock cards + chart placeholders).';
  readonly icon = 'analytics';

  readonly kpis = [
    { label: 'Daily active users', value: '3,482', icon: 'group', tone: 'good' as const, hint: 'Last 24h (mock)' },
    { label: 'New users this week', value: '412', icon: 'person_add', tone: 'good' as const, hint: 'Rolling 7d (mock)' },
    { label: 'Most active areas', value: 'Bandra, Khar', icon: 'place', tone: 'neutral' as const, hint: 'Top 2 (mock)' },
    { label: 'Most used categories', value: 'Marketplace, Events', icon: 'category', tone: 'neutral' as const, hint: 'Top 2 (mock)' },
    { label: 'Most reported type', value: 'Marketplace', icon: 'flag', tone: 'warn' as const, hint: 'Last 30d (mock)' },
    { label: 'Business engagement', value: '41%', icon: 'storefront', tone: 'neutral' as const, hint: 'CTR (mock)' },
    { label: 'Society activity', value: '58%', icon: 'apartment', tone: 'neutral' as const, hint: 'Weekly (mock)' },
    { label: 'Blocked users', value: '33', icon: 'block', tone: 'bad' as const, hint: 'Current (mock)' }
  ];
}

