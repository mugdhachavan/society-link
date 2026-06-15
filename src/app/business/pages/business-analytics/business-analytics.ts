import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { CommonModule, DecimalPipe } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatTabsModule } from '@angular/material/tabs';
import { PageHeaderComponent } from '../../../layout/components/page-header/page-header';
import { seedBusinesses } from '../../business.mock';
import { BusinessOffer } from '../../business.models';

type Range = '7d' | '30d';

type Metric = {
  label: string;
  icon: string;
  value: number;
  deltaPct: number;
};

@Component({
  selector: 'app-business-analytics',
  imports: [
    CommonModule,
    DecimalPipe,
    MatCardModule,
    MatTabsModule,
    MatButtonModule,
    MatIconModule,
    MatSnackBarModule,
    PageHeaderComponent
  ],
  templateUrl: './business-analytics.html',
  styleUrl: './business-analytics.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class BusinessAnalyticsComponent {
  private readonly snackBar = inject(MatSnackBar);

  readonly title = 'Analytics';
  readonly subtitle = 'Insights and performance (frontend-only).';
  readonly icon = 'analytics';

  readonly range = signal<Range>('7d');
  readonly offers = signal<BusinessOffer[]>((seedBusinesses()[0]?.offers ?? []).slice());

  readonly metrics = computed<Metric[]>(() => {
    const r = this.range();
    const boost = r === '30d' ? 1.0 : 0.38;
    return [
      { label: 'Profile views', icon: 'visibility', value: Math.round(1240 * boost), deltaPct: 12 },
      { label: 'Enquiries', icon: 'support_agent', value: Math.round(18 * boost), deltaPct: 8 },
      { label: 'Offer clicks', icon: 'ads_click', value: Math.round(84 * boost), deltaPct: 18 },
      { label: 'Saved by users', icon: 'bookmark', value: Math.round(96 * boost), deltaPct: 6 }
    ];
  });

  readonly chart = computed(() => {
    const r = this.range();
    const points = r === '30d' ? 14 : 7;
    const base = r === '30d' ? 80 : 40;
    const wave = Array.from({ length: points }, (_, i) => Math.round(base + 18 * Math.sin(i * 0.7) + i * (r === '30d' ? 2 : 3)));
    const max = Math.max(...wave, 1);
    const labels = Array.from({ length: points }, (_, i) => (r === '30d' ? `W${i + 1}` : `D${i + 1}`));
    return { values: wave, max, labels };
  });

  readonly topOffers = computed(() => [...this.offers()].sort((a, b) => b.clicks - a.clicks).slice(0, 4));

  exportCsv(): void {
    this.snackBar.open('Export started (mock).', 'OK', { duration: 1400 });
  }

  pct(v: number): number {
    const max = this.chart().max || 1;
    return Math.round((v / max) * 100);
  }
}

