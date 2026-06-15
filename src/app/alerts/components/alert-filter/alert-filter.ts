import { ChangeDetectionStrategy, Component, EventEmitter, Input, OnChanges, Output, SimpleChanges, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatSelectModule } from '@angular/material/select';
import { ALERT_SEVERITIES, ALERT_STATUSES, DEFAULT_ALERT_FILTERS } from '../../alerts.constants';
import { AlertFilters } from '../../alerts.models';

@Component({
  selector: 'app-alert-filter',
  imports: [MatCardModule, MatFormFieldModule, MatSelectModule, MatButtonModule, MatIconModule, ReactiveFormsModule],
  templateUrl: './alert-filter.html',
  styleUrl: './alert-filter.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class AlertFilterComponent implements OnChanges {
  private readonly fb = inject(FormBuilder);

  @Input() value: AlertFilters = DEFAULT_ALERT_FILTERS;
  @Input() areas: string[] = ['All areas'];
  @Output() valueChange = new EventEmitter<AlertFilters>();

  protected readonly severities = ['Any', ...ALERT_SEVERITIES] as const;
  protected readonly statuses = ['Any', ...ALERT_STATUSES] as const;

  readonly form = this.fb.group<AlertFilters>({
    severity: DEFAULT_ALERT_FILTERS.severity,
    area: DEFAULT_ALERT_FILTERS.area,
    status: DEFAULT_ALERT_FILTERS.status
  });

  constructor() {
    this.form.valueChanges.subscribe((v) => this.valueChange.emit(v as AlertFilters));
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['value']) this.form.patchValue(this.value, { emitEvent: false });
  }

  reset(): void {
    this.form.reset(DEFAULT_ALERT_FILTERS);
  }
}

