import { ChangeDetectionStrategy, Component, EventEmitter, Input, OnChanges, Output, SimpleChanges, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatSelectModule } from '@angular/material/select';
import { DEFAULT_HELP_FILTERS, HELP_CATEGORIES, HELP_STATUSES, HELP_URGENCY } from '../../local-help.constants';
import { HelpFilters } from '../../local-help.models';

@Component({
  selector: 'app-help-filter',
  imports: [MatCardModule, MatFormFieldModule, MatSelectModule, MatButtonModule, MatIconModule, ReactiveFormsModule],
  templateUrl: './help-filter.html',
  styleUrl: './help-filter.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class HelpFilterComponent implements OnChanges {
  private readonly fb = inject(FormBuilder);

  @Input() value: HelpFilters = DEFAULT_HELP_FILTERS;
  @Output() valueChange = new EventEmitter<HelpFilters>();

  protected readonly categories = ['Any', ...HELP_CATEGORIES] as const;
  protected readonly urgencies = ['Any', ...HELP_URGENCY] as const;
  protected readonly statuses = ['Any', ...HELP_STATUSES] as const;

  readonly form = this.fb.group<HelpFilters>({
    category: DEFAULT_HELP_FILTERS.category,
    urgency: DEFAULT_HELP_FILTERS.urgency,
    status: DEFAULT_HELP_FILTERS.status
  });

  constructor() {
    this.form.valueChanges.subscribe((v) => this.valueChange.emit(v as HelpFilters));
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (!changes['value']) return;
    this.form.patchValue(this.value, { emitEvent: false });
  }

  reset(): void {
    this.form.reset(DEFAULT_HELP_FILTERS);
  }
}

