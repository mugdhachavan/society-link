import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { PageHeaderComponent } from '../../../layout/components/page-header/page-header';
import { AdminStatCardComponent } from '../../components/admin-stat-card/admin-stat-card';
import { seedAdminStats, seedBusinessVerifications, seedReports, seedSocietyVerifications } from '../../admin.mock';
import { BusinessVerificationRow, ReportRow, SocietyVerificationRow } from '../../admin.models';

@Component({
  selector: 'app-admin-dashboard',
  imports: [CommonModule, MatCardModule, MatIconModule, MatChipsModule, PageHeaderComponent, AdminStatCardComponent],
  templateUrl: './admin-dashboard.html',
  styleUrl: './admin-dashboard.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class AdminDashboardComponent {
  readonly title = 'Admin Dashboard';
  readonly subtitle = 'System overview, queues and platform health (frontend-only).';
  readonly icon = 'monitoring';

  readonly stats = signal(seedAdminStats());
  readonly recentReports = signal<ReportRow[]>(seedReports().slice(0, 3));
  readonly pendingBusinesses = signal<BusinessVerificationRow[]>(
    seedBusinessVerifications().filter((b) => b.status === 'Pending').slice(0, 5)
  );
  readonly pendingSocieties = signal<SocietyVerificationRow[]>(
    seedSocietyVerifications().filter((s) => s.status === 'Pending').slice(0, 5)
  );

  readonly pendingTotal = computed(() => this.pendingBusinesses().length + this.pendingSocieties().length);
}

