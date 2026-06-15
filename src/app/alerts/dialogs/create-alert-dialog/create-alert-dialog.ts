import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { ALERT_CATEGORIES, ALERT_SEVERITIES, ALERT_VISIBILITY } from '../../alerts.constants';
import { AlertCategory, AlertItem, AlertSeverity, AlertVisibility } from '../../alerts.models';

export interface CreateAlertDialogData {
  currentUserName: string;
  areas: string[];
}

export interface CreateAlertDialogResult {
  created?: AlertItem;
}

@Component({
  selector: 'app-create-alert-dialog',
  imports: [
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatSlideToggleModule,
    MatButtonModule,
    MatIconModule,
    ReactiveFormsModule
  ],
  templateUrl: './create-alert-dialog.html',
  styleUrl: './create-alert-dialog.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class CreateAlertDialogComponent {
  private readonly fb = inject(FormBuilder);
  private readonly dialogRef = inject(MatDialogRef<CreateAlertDialogComponent, CreateAlertDialogResult>);
  protected readonly data = inject<CreateAlertDialogData>(MAT_DIALOG_DATA);

  protected readonly categories = ALERT_CATEGORIES;
  protected readonly severities = ALERT_SEVERITIES;
  protected readonly visibility = ALERT_VISIBILITY;

  readonly form = this.fb.group({
    title: ['', [Validators.required, Validators.maxLength(70)]],
    category: [null as AlertCategory | null, [Validators.required]],
    severity: [null as AlertSeverity | null, [Validators.required]],
    area: [null as string | null, [Validators.required]],
    description: ['', [Validators.required, Validators.minLength(10), Validators.maxLength(280)]],
    visibility: ['Society only' as AlertVisibility, [Validators.required]],
    photoName: [''],
    notifyNearby: [true]
  });

  close(): void {
    this.dialogRef.close({});
  }

  onPhotoSelected(files: FileList | null): void {
    const name = files && files.length ? files[0]!.name : '';
    this.form.patchValue({ photoName: name });
  }

  submit(): void {
    this.form.markAllAsTouched();
    if (this.form.invalid) return;

    const v = this.form.value;
    const created: AlertItem = {
      id: crypto.randomUUID(),
      title: (v.title ?? '').trim(),
      category: v.category as AlertCategory,
      severity: v.severity as AlertSeverity,
      area: v.area as string,
      description: (v.description ?? '').trim(),
      visibility: v.visibility as AlertVisibility,
      photoName: (v.photoName ?? '').trim() || undefined,
      notifyNearby: Boolean(v.notifyNearby),
      status: 'Active',
      createdAt: new Date(),
      postedBy: { name: this.data.currentUserName, verified: true, role: 'resident' }
    };

    this.dialogRef.close({ created });
  }
}

