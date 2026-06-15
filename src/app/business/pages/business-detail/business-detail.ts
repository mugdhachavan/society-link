import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatTabsModule } from '@angular/material/tabs';
import { MatTooltipModule } from '@angular/material/tooltip';
import { BusinessCardComponent } from '../../components/business-card/business-card';
import { BusinessOfferCardComponent } from '../../components/business-offer-card/business-offer-card';
import { BusinessReviewCardComponent } from '../../components/business-review-card/business-review-card';
import { seedBusinesses } from '../../business.mock';
import { Business } from '../../business.models';

@Component({
  selector: 'app-business-detail',
  imports: [
    DecimalPipe,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatChipsModule,
    MatTabsModule,
    MatSnackBarModule,
    MatTooltipModule,
    BusinessOfferCardComponent,
    BusinessReviewCardComponent,
    BusinessCardComponent
  ],
  templateUrl: './business-detail.html',
  styleUrl: './business-detail.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class BusinessDetailComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly snackBar = inject(MatSnackBar);

  readonly businesses = signal<Business[]>(seedBusinesses());

  readonly id = computed(() => this.route.snapshot.paramMap.get('id') ?? '');
  readonly business = computed(() => this.businesses().find((b) => b.id === this.id()) ?? null);

  readonly similar = computed(() => {
    const b = this.business();
    if (!b) return [];
    return this.businesses()
      .filter((x) => x.id !== b.id && x.category === b.category)
      .slice(0, 3);
  });

  stars(rating: number): number[] {
    return [1, 2, 3, 4, 5].map((x) => (rating >= x ? 2 : rating >= x - 0.5 ? 1 : 0));
  }

  back(): void {
    void this.router.navigate(['/app/businesses']);
  }

  toggleSave(b: Business): void {
    const saved = !b.saved;
    this.businesses.set(this.businesses().map((x) => (x.id === b.id ? { ...x, saved } : x)));
    this.snackBar.open(saved ? 'Saved business.' : 'Removed from saved.', 'OK', { duration: 1400 });
  }

  contactBusiness(b: Business): void {
    this.snackBar.open(`Contact (mock): ${b.phone}`, 'OK', { duration: 1600 });
  }

  directionsBusiness(b: Business): void {
    this.snackBar.open(`Directions (mock): ${b.area}`, 'OK', { duration: 1600 });
  }

  openSimilar(b: Business): void {
    void this.router.navigate(['/app/businesses', b.id]);
  }
}
