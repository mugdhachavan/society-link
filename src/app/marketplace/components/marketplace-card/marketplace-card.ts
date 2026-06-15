import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { MatTooltipModule } from '@angular/material/tooltip';
import { CATEGORY_ICON } from '../../marketplace.constants';
import { MarketplaceItem } from '../../marketplace.models';

@Component({
  selector: 'app-marketplace-card',
  imports: [CurrencyPipe, MatCardModule, MatIconModule, MatButtonModule, MatTooltipModule, MatChipsModule, MatMenuModule],
  templateUrl: './marketplace-card.html',
  styleUrl: './marketplace-card.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class MarketplaceCardComponent {
  @Input({ required: true }) item!: MarketplaceItem;
  @Output() open = new EventEmitter<MarketplaceItem>();
  @Output() save = new EventEmitter<MarketplaceItem>();
  @Output() chat = new EventEmitter<MarketplaceItem>();
  @Output() report = new EventEmitter<MarketplaceItem>();

  get icon(): string {
    return CATEGORY_ICON[this.item.category] ?? 'shopping_bag';
  }

  get statusClass(): string {
    if (this.item.status === 'Available') return 'st-av';
    if (this.item.status === 'Reserved') return 'st-res';
    if (this.item.status === 'Sold') return 'st-sold';
    return 'st-don';
  }

  onOpen(): void {
    this.open.emit(this.item);
  }

  onSave(e: MouseEvent): void {
    e.stopPropagation();
    this.save.emit(this.item);
  }

  onChat(e: MouseEvent): void {
    e.stopPropagation();
    this.chat.emit(this.item);
  }

  onReport(): void {
    this.report.emit(this.item);
  }
}
