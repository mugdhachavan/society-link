import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatTabsModule } from '@angular/material/tabs';
import { PageHeaderComponent } from '../../../layout/components/page-header/page-header';
import { seedBusinesses } from '../../business.mock';
import { BusinessOffer } from '../../business.models';
import { BusinessOfferCardComponent } from '../../components/business-offer-card/business-offer-card';

type OfferTab = 'Active' | 'Scheduled' | 'Expired';

@Component({
  selector: 'app-business-offers',
  imports: [
    CommonModule,
    MatCardModule,
    MatTabsModule,
    MatButtonModule,
    MatIconModule,
    MatSnackBarModule,
    PageHeaderComponent,
    BusinessOfferCardComponent
  ],
  templateUrl: './business-offers.html',
  styleUrl: './business-offers.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class BusinessOffersComponent {
  private readonly snackBar = inject(MatSnackBar);

  readonly title = 'Offers';
  readonly subtitle = 'Create and manage offers to increase reach (frontend-only).';
  readonly icon = 'local_offer';

  readonly tabIndex = signal(0);
  readonly tab = computed<OfferTab>(() => (this.tabIndex() === 1 ? 'Scheduled' : this.tabIndex() === 2 ? 'Expired' : 'Active'));

  readonly offers = signal<BusinessOffer[]>(this.seedOffers());

  readonly activeOffers = computed(() => this.offers().filter((o) => o.active && !isExpired(o)));
  readonly scheduledOffers = computed(() => this.offers().filter((o) => o.active && isScheduled(o)));
  readonly expiredOffers = computed(() => this.offers().filter((o) => !o.active || isExpired(o)));

  createOffer(): void {
    this.snackBar.open('Create offer (mock).', 'OK', { duration: 1400 });
  }

  duplicateOffer(o: BusinessOffer): void {
    const copy: BusinessOffer = {
      ...o,
      id: `${o.id}-copy-${Math.floor(Math.random() * 1000)}`,
      title: `${o.title} (Copy)`,
      clicks: 0,
      active: false
    };
    this.offers.set([copy, ...this.offers()]);
    this.snackBar.open('Offer duplicated as draft (mock).', 'OK', { duration: 1500 });
  }

  deactivateOffer(id: string): void {
    this.offers.set(this.offers().map((o) => (o.id === id ? { ...o, active: false } : o)));
    this.snackBar.open('Offer deactivated (mock).', 'OK', { duration: 1400 });
  }

  private seedOffers(now = new Date()): BusinessOffer[] {
    const base = seedBusinesses(now)[0]?.offers ?? [];
    const plusDays = (d: number) => new Date(now.getTime() + d * 24 * 60 * 60 * 1000).toISOString();
    const minusDays = (d: number) => new Date(now.getTime() - d * 24 * 60 * 60 * 1000).toISOString();

    return [
      ...base,
      {
        id: 'o-sched',
        title: 'Buy 1 Get 1 on cold coffee',
        description: 'Starts next weekend. Limited hours 4â€“7 PM.',
        validTillISO: plusDays(12),
        clicks: 0,
        active: true
      },
      {
        id: 'o-exp',
        title: 'Free dessert with any main course',
        description: 'Expired offer (example).',
        validTillISO: minusDays(2),
        clicks: 41,
        active: false
      }
    ];
  }
}

function isExpired(o: BusinessOffer, now = new Date()): boolean {
  return new Date(o.validTillISO).getTime() < now.getTime();
}

function isScheduled(o: BusinessOffer, now = new Date()): boolean {
  const until = new Date(o.validTillISO).getTime();
  const daysLeft = (until - now.getTime()) / (24 * 60 * 60 * 1000);
  return daysLeft >= 8;
}
