import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';

type DialogData = { postId: string };

@Component({
  selector: 'app-report-post-dialog',
  imports: [
    MatDialogModule,
    ReactiveFormsModule,
    MatButtonModule,
    MatFormFieldModule,
    MatIconModule,
    MatInputModule,
    MatSelectModule
  ],
  templateUrl: './report-post-dialog.html',
  styleUrl: './report-post-dialog.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ReportPostDialogComponent {
  readonly data = inject<DialogData>(MAT_DIALOG_DATA);
  private readonly ref = inject(MatDialogRef<ReportPostDialogComponent>);
  private readonly fb = inject(FormBuilder);

  readonly reasons = [
    'Spam',
    'Harassment',
    'False information',
    'Hate speech',
    'Scam',
    'Other'
  ] as const;

  readonly form = this.fb.nonNullable.group({
    reason: this.fb.nonNullable.control<(typeof this.reasons)[number]>('Spam', [Validators.required]),
    details: this.fb.nonNullable.control('')
  });

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.ref.close(true);
  }
}

