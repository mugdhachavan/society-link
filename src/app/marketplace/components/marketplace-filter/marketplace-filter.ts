import { ChangeDetectionStrategy, Component, EventEmitter, Input, OnChanges, Output, SimpleChanges, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { DEFAULT_MARKETPLACE_FILTERS, MARKETPLACE_CATEGORIES, PRICE_FILTERS } from '../../marketplace.constants';
import { MarketplaceFilters } from '../../marketplace.models';

@Component({
  selector: 'app-marketplace-filter',
  imports: [MatCardModule, MatFormFieldModule, MatInputModule, MatSelectModule, MatButtonModule, MatIconModule, ReactiveFormsModule],
  templateUrl: './marketplace-filter.html',
  styleUrl: './marketplace-filter.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class MarketplaceFilterComponent implements OnChanges {
  private readonly fb = inject(FormBuilder);

  @Input() value: MarketplaceFilters = DEFAULT_MARKETPLACE_FILTERS;
  @Input() locations: string[] = ['All locations'];
  @Output() valueChange = new EventEmitter<MarketplaceFilters>();

  protected readonly categories = ['Any', ...MARKETPLACE_CATEGORIES] as const;
  protected readonly prices = PRICE_FILTERS;
  protected readonly conditions = ['Any', 'New', 'Like New', 'Good', 'Used', 'Needs Repair'] as const;
  protected readonly statuses = ['Any', 'Available', 'Reserved', 'Sold', 'Donated'] as const;

  readonly form = this.fb.group<MarketplaceFilters>({
    query: DEFAULT_MARKETPLACE_FILTERS.query,
    category: DEFAULT_MARKETPLACE_FILTERS.category,
    price: DEFAULT_MARKETPLACE_FILTERS.price,
    condition: DEFAULT_MARKETPLACE_FILTERS.condition,
    location: DEFAULT_MARKETPLACE_FILTERS.location,
    status: DEFAULT_MARKETPLACE_FILTERS.status
  });

  constructor() {
    this.form.valueChanges.subscribe((v) => this.valueChange.emit(v as MarketplaceFilters));
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['value']) this.form.patchValue(this.value, { emitEvent: false });
  }

  reset(): void {
    this.form.reset(DEFAULT_MARKETPLACE_FILTERS);
  }
}

