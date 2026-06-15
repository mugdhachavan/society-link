import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MarketplaceCardComponent } from '../../components/marketplace-card/marketplace-card';
import { MarketplaceFilterComponent } from '../../components/marketplace-filter/marketplace-filter';
import { DEFAULT_MARKETPLACE_FILTERS } from '../../marketplace.constants';
import { seedMarketplaceItems } from '../../marketplace.mock';
import { MarketplaceFilters, MarketplaceItem } from '../../marketplace.models';
import { AddItemDialogComponent } from '../../dialogs/add-item-dialog/add-item-dialog';

@Component({
  selector: 'app-marketplace',
  imports: [
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatDialogModule,
    MatSnackBarModule,
    MatTooltipModule,
    MarketplaceFilterComponent,
    MarketplaceCardComponent
  ],
  templateUrl: './marketplace.html',
  styleUrl: './marketplace.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class MarketplaceComponent {
  private readonly router = inject(Router);
  private readonly dialog = inject(MatDialog);
  private readonly snackBar = inject(MatSnackBar);

  readonly pageTitle = 'Local Marketplace';
  readonly subtitle = 'Buy, sell, donate, or exchange items with nearby verified residents.';

  readonly currentUserName = 'You';
  readonly locations = ['Bandra East', 'Khar West', 'Santacruz', 'Kurla', 'Dadar'];

  readonly filters = signal<MarketplaceFilters>(DEFAULT_MARKETPLACE_FILTERS);
  readonly items = signal<MarketplaceItem[]>(seedMarketplaceItems());

  readonly locationsWithAll = computed(() => ['All locations', ...this.locations]);

  readonly filtered = computed(() => {
    const f = this.filters();
    const q = (f.query ?? '').trim().toLowerCase();

    return this.items()
      .filter((i) => (f.category === 'Any' ? true : i.category === f.category))
      .filter((i) => (f.condition === 'Any' ? true : i.condition === f.condition))
      .filter((i) => (f.status === 'Any' ? true : i.status === f.status))
      .filter((i) => (f.location === 'All locations' ? true : i.location === f.location))
      .filter((i) => matchesPrice(i.price, f.price))
      .filter((i) => {
        if (!q) return true;
        const hay = `${i.name} ${i.category} ${i.condition} ${i.location} ${i.seller.name}`.toLowerCase();
        return hay.includes(q);
      })
      .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
  });

  setFilters(v: MarketplaceFilters): void {
    this.filters.set(v);
  }

  addItem(): void {
    const ref = this.dialog.open(AddItemDialogComponent, {
      width: '760px',
      maxWidth: '95vw',
      maxHeight: '92vh',
      panelClass: 'sl-marketplace-dialog',
      data: { currentUserName: this.currentUserName, locations: this.locations }
    });
    ref.afterClosed().subscribe((res) => {
      const created = res?.created;
      if (!created) return;
      this.items.set([created, ...this.items()]);
      this.snackBar.open('Item added (mock).', 'OK', { duration: 1600 });
    });
  }

  openDetail(i: MarketplaceItem): void {
    void this.router.navigate(['/app/marketplace', i.id]);
  }

  toggleSave(i: MarketplaceItem): void {
    let saved = false;
    this.items.set(
      this.items().map((x) => {
        if (x.id !== i.id) return x;
        saved = !x.saved;
        return { ...x, saved };
      })
    );
    this.snackBar.open(saved ? 'Saved.' : 'Removed from saved.', 'OK', { duration: 1400 });
  }

  chat(i: MarketplaceItem): void {
    this.snackBar.open(`Chat with ${i.seller.name} (mock).`, 'OK', { duration: 1600 });
  }

  report(_i: MarketplaceItem): void {
    this.snackBar.open('Report submitted (mock).', 'OK', { duration: 1500 });
  }
}

function matchesPrice(price: number, f: MarketplaceFilters['price']): boolean {
  if (f === 'Any') return true;
  if (f === 'Free') return price === 0;
  if (f === 'Under ₹500') return price > 0 && price < 500;
  if (f === '₹500–₹2000') return price >= 500 && price <= 2000;
  return price > 2000;
}

