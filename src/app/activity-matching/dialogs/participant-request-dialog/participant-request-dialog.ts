import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { DatePipe } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { ActivityRequest } from '../../activity-matching.models';

export interface ParticipantRequestDialogData {
  activity: ActivityRequest;
}

export interface ParticipantRequestDialogResult {
  message?: string;
  sent: boolean;
}

@Component({
  selector: 'app-participant-request-dialog',
  imports: [DatePipe, MatDialogModule, MatFormFieldModule, MatInputModule, MatButtonModule, MatIconModule, ReactiveFormsModule],
  templateUrl: './participant-request-dialog.html',
  styleUrl: './participant-request-dialog.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ParticipantRequestDialogComponent {
  private readonly dialogRef = inject(MatDialogRef<ParticipantRequestDialogComponent, ParticipantRequestDialogResult>);
  protected readonly data = inject<ParticipantRequestDialogData>(MAT_DIALOG_DATA);

  private readonly fb = inject(FormBuilder);
  readonly form = this.fb.group({
    message: ['', [Validators.maxLength(160)]]
  });

  close(): void {
    this.dialogRef.close({ sent: false });
  }

  send(): void {
    const message = (this.form.value.message ?? '').trim();
    this.dialogRef.close({ sent: true, message: message || undefined });
  }
}
