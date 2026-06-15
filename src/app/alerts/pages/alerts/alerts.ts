import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatTabsModule } from '@angular/material/tabs';
import { MatTooltipModule } from '@angular/material/tooltip';
import { AlertCardComponent } from '../../components/alert-card/alert-card';
import { AlertFilterComponent } from '../../components/alert-filter/alert-filter';
import { AlertHistoryComponent } from '../../components/alert-history/alert-history';
import { DEFAULT_ALERT_FILTERS } from '../../alerts.constants';
import { AlertFilters, AlertItem } from '../../alerts.models';
import { CreateAlertDialogComponent } from '../../dialogs/create-alert-dialog/create-alert-dialog';

@Component({
  selector: 'app-alerts',
  imports: [
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatDialogModule,
    MatSnackBarModule,
    MatTabsModule,
    MatTooltipModule,
    AlertFilterComponent,
    AlertCardComponent,
    AlertHistoryComponent
  ],
  templateUrl: './alerts.html',
  styleUrl: './alerts.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class AlertsComponent {
  private readonly dialog = inject(MatDialog);
  private readonly snackBar = inject(MatSnackBar);

  readonly pageTitle = 'Local Alerts';
  readonly subtitle = 'Stay updated with important safety and utility alerts near your area.';
  readonly currentUserName = 'You';
  readonly areas = ['Bandra East', 'Khar West', 'Santacruz', 'Kurla', 'Dadar'];

  readonly filters = signal<AlertFilters>(DEFAULT_ALERT_FILTERS);
  readonly alerts = signal<AlertItem[]>(this.seedAlerts());

  readonly areasWithAll = computed(() => ['All areas', ...this.areas]);

  readonly active = computed(() => this.filtered().filter((a) => a.status === 'Active'));
  readonly resolved = computed(() => this.filtered().filter((a) => a.status === 'Resolved'));
  readonly emergencyActiveCount = computed(() => this.active().filter((a) => a.severity === 'Emergency').length);

  readonly filtered = computed(() => {
    const f = this.filters();
    return this.alerts()
      .filter((a) => (f.severity === 'Any' ? true : a.severity === f.severity))
      .filter((a) => (f.status === 'Any' ? true : a.status === f.status))
      .filter((a) => (f.area === 'All areas' ? true : a.area === f.area))
      .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
  });

  setFilters(v: AlertFilters): void {
    this.filters.set(v);
  }

  openCreateAlert(): void {
    const ref = this.dialog.open(CreateAlertDialogComponent, {
      width: '760px',
      maxWidth: '95vw',
      maxHeight: '92vh',
      panelClass: 'sl-alerts-dialog',
      data: { currentUserName: this.currentUserName, areas: this.areas }
    });
    ref.afterClosed().subscribe((res) => {
      const created = res?.created;
      if (!created) return;
      this.alerts.set([created, ...this.alerts()]);
      this.snackBar.open('Alert created (mock).', 'OK', { duration: 1600 });
    });
  }

  resolve(a: AlertItem): void {
    this.alerts.set(this.alerts().map((x) => (x.id === a.id ? { ...x, status: 'Resolved' } : x)));
    this.snackBar.open('Marked as resolved (mock).', 'OK', { duration: 1500 });
  }

  report(_a: AlertItem): void {
    this.snackBar.open('Report submitted (mock).', 'OK', { duration: 1500 });
  }

  private seedAlerts(): AlertItem[] {
    const minutesAgo = (m: number) => new Date(Date.now() - m * 60_000);

    return [
      {
        id: 'al1',
        title: 'Emergency: Smoke near basement parking',
        category: 'Fire/Safety',
        severity: 'Emergency',
        area: 'Bandra East',
        description: 'Smoke detected near basement B2. Avoid parking area and use staircase. Security informed.',
        visibility: 'Society only',
        notifyNearby: true,
        status: 'Active',
        createdAt: minutesAgo(12),
        postedBy: { name: 'Society Admin', verified: true, role: 'societyAdmin' }
      },
      {
        id: 'al2',
        title: 'Power cut in Tower C',
        category: 'Power Cut',
        severity: 'High',
        area: 'Khar West',
        description: 'Power outage reported since 6:20 PM. Generator backup running for common areas.',
        visibility: '3 km',
        notifyNearby: true,
        status: 'Active',
        createdAt: minutesAgo(44),
        postedBy: { name: 'Rohan', verified: false, role: 'resident' }
      },
      {
        id: 'al3',
        title: 'Water supply slow pressure',
        category: 'Water Supply Issue',
        severity: 'Medium',
        area: 'Santacruz',
        description: 'Water pressure is low in upper floors. Maintenance checking pump.',
        visibility: 'Society only',
        notifyNearby: false,
        status: 'Active',
        createdAt: minutesAgo(90),
        postedBy: { name: 'Meera', verified: true, role: 'resident' }
      },
      {
        id: 'al4',
        title: 'Lost pet spotted near gate',
        category: 'Lost Pet',
        severity: 'Low',
        area: 'Kurla',
        description: 'Brown indie dog with red collar seen near main gate around 7 PM.',
        visibility: '5 km',
        notifyNearby: false,
        status: 'Resolved',
        createdAt: minutesAgo(220),
        postedBy: { name: 'Arjun', verified: true, role: 'resident' }
      }
    ];
  }
}
