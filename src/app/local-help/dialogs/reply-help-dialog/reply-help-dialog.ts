import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { HelpRequest, RecommendationPost } from '../../local-help.models';

export interface ReplyHelpDialogData {
  mode: 'help' | 'recommendation';
  helpRequest?: HelpRequest;
  recommendation?: RecommendationPost;
}

export interface ReplyHelpDialogResult {
  sent: boolean;
  message?: string;
}

@Component({
  selector: 'app-reply-help-dialog',
  imports: [MatDialogModule, MatFormFieldModule, MatInputModule, MatButtonModule, MatIconModule, ReactiveFormsModule],
  templateUrl: './reply-help-dialog.html',
  styleUrl: './reply-help-dialog.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ReplyHelpDialogComponent {
  private readonly dialogRef = inject(MatDialogRef<ReplyHelpDialogComponent, ReplyHelpDialogResult>);
  protected readonly data = inject<ReplyHelpDialogData>(MAT_DIALOG_DATA);
  private readonly fb = inject(FormBuilder);

  readonly form = this.fb.group({
    message: ['', [Validators.required, Validators.maxLength(220)]]
  });

  close(): void {
    this.dialogRef.close({ sent: false });
  }

  send(): void {
    this.form.markAllAsTouched();
    if (this.form.invalid) return;
    const message = (this.form.value.message ?? '').trim();
    this.dialogRef.close({ sent: true, message });
  }
}
