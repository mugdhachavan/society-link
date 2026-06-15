import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { MatIconModule } from '@angular/material/icon';
import { MatTooltipModule } from '@angular/material/tooltip';
import { CATEGORY_ICON } from '../../business.constants';
import { Business } from '../../business.models';

@Component({
  selector: 'app-business-card',
  imports: [DecimalPipe, MatCardModule, MatIconModule, MatButtonModule, MatTooltipModule, MatChipsModule],
  templateUrl: './business-card.html',
  styleUrl: './business-card.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class BusinessCardComponent {
  @Input({ required: true }) business!: Business;
  @Output() open = new EventEmitter<Business>();
  @Output() save = new EventEmitter<Business>();
  @Output() contact = new EventEmitter<Business>();
  @Output() directions = new EventEmitter<Business>();

  get icon(): string {
    return CATEGORY_ICON[this.business.category] ?? 'storefront';
  }

  stars(): number[] {
    return [1, 2, 3, 4, 5];
  }

  starIcon(i: number): string {
    const r = this.business.rating;
    if (r >= i) return 'star';
    if (r >= i - 0.5) return 'star_half';
    return 'star_outline';
  }

  onOpen(): void {
    this.open.emit(this.business);
  }

  onSave(e: MouseEvent): void {
    e.stopPropagation();
    this.save.emit(this.business);
  }

  onContact(e: MouseEvent): void {
    e.stopPropagation();
    this.contact.emit(this.business);
  }

  onDirections(e: MouseEvent): void {
    e.stopPropagation();
    this.directions.emit(this.business);
  }
}
