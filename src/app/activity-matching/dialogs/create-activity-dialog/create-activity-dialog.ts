import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { ACTIVITY_TYPES, DISTANCE_FILTERS, GENDER_PREFERENCES, SKILL_LEVELS } from '../../activity-matching.constants';
import { ActivityRequest, ActivityType, DistanceFilter, GenderPreference, SkillLevel } from '../../activity-matching.models';

export interface CreateActivityDialogResult {
  created?: ActivityRequest;
}

export interface CreateActivityDialogData {
  currentUserName: string;
}

@Component({
  selector: 'app-create-activity-dialog',
  imports: [
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatDatepickerModule,
    MatButtonModule,
    MatIconModule,
    ReactiveFormsModule
  ],
  templateUrl: './create-activity-dialog.html',
  styleUrl: './create-activity-dialog.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class CreateActivityDialogComponent {
  private readonly fb = inject(FormBuilder);
  private readonly dialogRef = inject(MatDialogRef<CreateActivityDialogComponent, CreateActivityDialogResult>);
  private readonly data = inject<CreateActivityDialogData>(MAT_DIALOG_DATA);

  protected readonly activityTypes = ACTIVITY_TYPES;
  protected readonly skillLevels = SKILL_LEVELS;
  protected readonly genders = GENDER_PREFERENCES.filter((g) => g !== 'Any') as Exclude<GenderPreference, 'Any'>[];
  protected readonly visibilityRanges = DISTANCE_FILTERS.filter((d) => d !== 'Any') as Exclude<DistanceFilter, 'Any'>[];

  readonly form = this.fb.group({
    activityName: ['', [Validators.required, Validators.maxLength(60)]],
    activityType: [null as ActivityType | null, [Validators.required]],
    date: [null as Date | null, [Validators.required]],
    timeFrom: ['', [Validators.required]],
    timeTo: ['', [Validators.required]],
    location: ['', [Validators.required, Validators.maxLength(80)]],
    requiredParticipants: [1, [Validators.required, Validators.min(1), Validators.max(20)]],
    skillLevel: [null as SkillLevel | null, [Validators.required]],
    genderPreference: [null as Exclude<GenderPreference, 'Any'> | null],
    visibilityRange: [null as Exclude<DistanceFilter, 'Any'> | null, [Validators.required]],
    description: ['', [Validators.maxLength(240)]]
  });

  close(): void {
    this.dialogRef.close({});
  }

  submit(): void {
    this.form.markAllAsTouched();
    if (this.form.invalid) return;

    const date = this.form.value.date as Date;
    const created: ActivityRequest = {
      id: crypto.randomUUID(),
      activityName: (this.form.value.activityName ?? '').trim(),
      activityType: this.form.value.activityType as ActivityType,
      dateISO: date.toISOString(),
      timeFrom: this.form.value.timeFrom as string,
      timeTo: this.form.value.timeTo as string,
      location: (this.form.value.location ?? '').trim(),
      distanceLabel: this.form.value.visibilityRange as Exclude<DistanceFilter, 'Any'>,
      requiredParticipants: Number(this.form.value.requiredParticipants ?? 1),
      joinedParticipants: 0,
      skillLevel: this.form.value.skillLevel as SkillLevel,
      genderPreference: this.form.value.genderPreference ?? undefined,
      visibilityRange: this.form.value.visibilityRange as Exclude<DistanceFilter, 'Any'>,
      status: 'Open',
      createdBy: { name: this.data.currentUserName, verified: true },
      description: (this.form.value.description ?? '').trim() || undefined,
      createdByMe: true
    };

    this.dialogRef.close({ created });
  }
}
