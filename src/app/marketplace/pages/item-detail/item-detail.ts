import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MarketplaceCardComponent } from '../../components/marketplace-card/marketplace-card';
import { SellerInfoCardComponent } from '../../components/seller-info-card/seller-info-card';
import { seedMarketplaceItems } from '../../marketplace.mock';
import { MarketplaceItem } from '../../marketplace.models';

@Component({
  selector: 'app-item-detail',
  imports: [
    CurrencyPipe,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatSnackBarModule,
    MatTooltipModule,
    SellerInfoCardComponent,
    MarketplaceCardComponent
  ],
  templateUrl: './item-detail.html',
  styleUrl: './item-detail.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ItemDetailComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly snackBar = inject(MatSnackBar);

  readonly items = signal<MarketplaceItem[]>(seedMarketplaceItems());
  readonly id = computed(() => this.route.snapshot.paramMap.get('id') ?? '');
  readonly item = computed(() => this.items().find((x) => x.id === this.id()) ?? null);

  readonly similar = computed(() => {
    const i = this.item();
    if (!i) return [];
    return this.items()
      .filter((x) => x.id !== i.id && x.category === i.category)
      .slice(0, 4);
  });

  back(): void {
    void this.router.navigate(['/app/marketplace']);
  }

  chat(i: MarketplaceItem): void {
    this.snackBar.open(`Chat with ${i.seller.name} (mock).`, 'OK', { duration: 1600 });
  }

  toggleSave(i: MarketplaceItem): void {
    const saved = !i.saved;
    this.items.set(this.items().map((x) => (x.id === i.id ? { ...x, saved } : x)));
    this.snackBar.open(saved ? 'Saved.' : 'Removed from saved.', 'OK', { duration: 1400 });
  }

  report(_i: MarketplaceItem): void {
    this.snackBar.open('Report submitted (mock).', 'OK', { duration: 1500 });
  }

  markSold(i: MarketplaceItem): void {
    this.items.set(this.items().map((x) => (x.id === i.id ? { ...x, status: 'Sold' } : x)));
    this.snackBar.open('Marked as sold (mock).', 'OK', { duration: 1500 });
  }

  openSimilar(i: MarketplaceItem): void {
    void this.router.navigate(['/app/marketplace', i.id]);
  }
}

