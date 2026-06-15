import { ChangeDetectionStrategy, Component, EventEmitter, Input, OnChanges, Output, SimpleChanges, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatSelectModule } from '@angular/material/select';
import {
  ACTIVITY_TYPES,
  DEFAULT_FILTERS,
  DISTANCE_FILTERS,
  GENDER_PREFERENCES,
  SKILL_LEVELS,
  STATUS_FILTERS,
  TIME_FILTERS
} from '../../activity-matching.constants';
import { ActivityFilters } from '../../activity-matching.models';

@Component({
  selector: 'app-activity-filter',
  imports: [MatCardModule, MatFormFieldModule, MatSelectModule, MatButtonModule, MatIconModule, ReactiveFormsModule],
  templateUrl: './activity-filter.html',
  styleUrl: './activity-filter.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ActivityFilterComponent implements OnChanges {
  private readonly fb = inject(FormBuilder);

  @Input() value: ActivityFilters = DEFAULT_FILTERS;
  @Output() valueChange = new EventEmitter<ActivityFilters>();

  protected readonly activityTypes = ['Any', ...ACTIVITY_TYPES] as const;
  protected readonly distances = DISTANCE_FILTERS;
  protected readonly times = TIME_FILTERS;
  protected readonly skillLevels = SKILL_LEVELS;
  protected readonly genders = GENDER_PREFERENCES;
  protected readonly statuses = STATUS_FILTERS;

  readonly form = this.fb.group<ActivityFilters>({
    activityType: DEFAULT_FILTERS.activityType,
    distance: DEFAULT_FILTERS.distance,
    time: DEFAULT_FILTERS.time,
    skillLevel: DEFAULT_FILTERS.skillLevel,
    genderPreference: DEFAULT_FILTERS.genderPreference,
    status: DEFAULT_FILTERS.status
  });

  constructor() {
    this.form.valueChanges.subscribe((value) => {
      this.valueChange.emit(value as ActivityFilters);
    });
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (!changes['value']) return;
    this.form.patchValue(this.value, { emitEvent: false });
  }

  reset(): void {
    this.form.reset(DEFAULT_FILTERS);
  }
}
