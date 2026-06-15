import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatTooltipModule } from '@angular/material/tooltip';
import { BusinessCardComponent } from '../../components/business-card/business-card';
import { BusinessFilterComponent } from '../../components/business-filter/business-filter';
import { DEFAULT_BUSINESS_FILTERS } from '../../business.constants';
import { Business, BusinessFilters } from '../../business.models';
import { seedBusinesses } from '../../business.mock';

@Component({
  selector: 'app-business-listing',
  imports: [
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatSnackBarModule,
    MatTooltipModule,
    BusinessFilterComponent,
    BusinessCardComponent
  ],
  templateUrl: './business-listing.html',
  styleUrl: './business-listing.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class BusinessListingComponent {
  private readonly router = inject(Router);
  private readonly snackBar = inject(MatSnackBar);

  readonly pageTitle = 'Discover Local Businesses Near You';
  readonly subtitle = 'Find trusted cafes, medical stores, tutors, repair services, and more around your area.';

  readonly filters = signal<BusinessFilters>(DEFAULT_BUSINESS_FILTERS);
  readonly businesses = signal<Business[]>(seedBusinesses());

  readonly featured = computed(() => this.businesses().filter((b) => b.featured));

  readonly filtered = computed(() => {
    const f = this.filters();
    const q = (f.query ?? '').trim().toLowerCase();

    return this.businesses()
      .filter((b) => {
        if (f.verifiedOnly && !b.verified) return false;
        if (f.category !== 'Any' && b.category !== f.category) return false;
        if (f.distance !== 'Any' && b.distanceLabel !== f.distance) return false;
        if (f.rating !== 'Any') {
          const min = f.rating === '4.5+' ? 4.5 : f.rating === '4.0+' ? 4.0 : 3.5;
          if (b.rating < min) return false;
        }
        if (!q) return true;
        const hay = `${b.name} ${b.categoryLabel ?? b.category} ${b.address} ${b.services.join(' ')}`.toLowerCase();
        return hay.includes(q);
      })
      .sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0) || b.rating - a.rating);
  });

  setFilters(v: BusinessFilters): void {
    this.filters.set(v);
  }

  openDetail(b: Business): void {
    void this.router.navigate(['/app/businesses', b.id]);
  }

  onSave(b: Business): void {
    let saved = false;
    this.businesses.set(
      this.businesses().map((x) => {
        if (x.id !== b.id) return x;
        saved = !x.saved;
        return { ...x, saved };
      })
    );
    this.snackBar.open(saved ? 'Saved business.' : 'Removed from saved.', 'OK', { duration: 1400 });
  }

  onContact(b: Business): void {
    this.snackBar.open(`Contact (mock): ${b.phone}`, 'OK', { duration: 1600 });
  }

  onDirections(b: Business): void {
    this.snackBar.open(`Directions (mock): ${b.area}`, 'OK', { duration: 1600 });
  }

  trackById(_: number, b: Business): string {
    return b.id;
  }
}
