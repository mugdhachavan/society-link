import { ChangeDetectionStrategy, Component, EventEmitter, Input, OnChanges, Output, SimpleChanges, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { DEFAULT_EVENT_FILTERS, EVENT_CATEGORIES } from '../../events.constants';
import { EventFilters } from '../../events.models';

@Component({
  selector: 'app-event-filter',
  imports: [
    MatCardModule,
    MatFormFieldModule,
    MatSelectModule,
    MatInputModule,
    MatDatepickerModule,
    MatButtonModule,
    MatIconModule,
    ReactiveFormsModule
  ],
  templateUrl: './event-filter.html',
  styleUrl: './event-filter.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class EventFilterComponent implements OnChanges {
  private readonly fb = inject(FormBuilder);

  @Input() value: EventFilters = DEFAULT_EVENT_FILTERS;
  @Output() valueChange = new EventEmitter<EventFilters>();

  protected readonly categories = ['Any', ...EVENT_CATEGORIES] as const;

  readonly form = this.fb.group<EventFilters>({
    category: DEFAULT_EVENT_FILTERS.category,
    date: DEFAULT_EVENT_FILTERS.date
  });

  constructor() {
    this.form.valueChanges.subscribe((v) => this.valueChange.emit(v as EventFilters));
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['value']) this.form.patchValue(this.value, { emitEvent: false });
  }

  clearDate(): void {
    this.form.patchValue({ date: null });
  }

  reset(): void {
    this.form.reset(DEFAULT_EVENT_FILTERS);
  }
}

