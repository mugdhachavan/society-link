import { ChangeDetectionStrategy, Component, EventEmitter, Input, OnChanges, Output, SimpleChanges, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { BUSINESS_CATEGORIES, DEFAULT_BUSINESS_FILTERS, DISTANCE_FILTERS, RATING_FILTERS } from '../../business.constants';
import { BusinessFilters } from '../../business.models';

@Component({
  selector: 'app-business-filter',
  imports: [
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatSlideToggleModule,
    MatButtonModule,
    MatIconModule,
    ReactiveFormsModule
  ],
  templateUrl: './business-filter.html',
  styleUrl: './business-filter.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class BusinessFilterComponent implements OnChanges {
  private readonly fb = inject(FormBuilder);

  @Input() value: BusinessFilters = DEFAULT_BUSINESS_FILTERS;
  @Output() valueChange = new EventEmitter<BusinessFilters>();

  protected readonly categories = ['Any', ...BUSINESS_CATEGORIES] as const;
  protected readonly distances = DISTANCE_FILTERS;
  protected readonly ratings = RATING_FILTERS;

  readonly form = this.fb.group<BusinessFilters>({
    query: DEFAULT_BUSINESS_FILTERS.query,
    category: DEFAULT_BUSINESS_FILTERS.category,
    distance: DEFAULT_BUSINESS_FILTERS.distance,
    rating: DEFAULT_BUSINESS_FILTERS.rating,
    verifiedOnly: DEFAULT_BUSINESS_FILTERS.verifiedOnly
  });

  constructor() {
    this.form.valueChanges.subscribe((v) => this.valueChange.emit(v as BusinessFilters));
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (!changes['value']) return;
    this.form.patchValue(this.value, { emitEvent: false });
  }

  reset(): void {
    this.form.reset(DEFAULT_BUSINESS_FILTERS);
  }
}

