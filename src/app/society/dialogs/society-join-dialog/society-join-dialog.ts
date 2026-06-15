import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { Society, SocietyJoinRequest } from '../../society.models';

export interface SocietyJoinDialogData {
  society: Society;
}

export interface SocietyJoinDialogResult {
  submitted?: SocietyJoinRequest;
}

@Component({
  selector: 'app-society-join-dialog',
  imports: [MatDialogModule, MatFormFieldModule, MatInputModule, MatButtonModule, MatIconModule, ReactiveFormsModule],
  templateUrl: './society-join-dialog.html',
  styleUrl: './society-join-dialog.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class SocietyJoinDialogComponent {
  private readonly fb = inject(FormBuilder);
  private readonly dialogRef = inject(MatDialogRef<SocietyJoinDialogComponent, SocietyJoinDialogResult>);
  protected readonly data = inject<SocietyJoinDialogData>(MAT_DIALOG_DATA);

  readonly form = this.fb.group({
    societyName: [{ value: this.data.society.name, disabled: true }, [Validators.required]],
    inviteCode: ['', [Validators.maxLength(16)]],
    flatNumber: ['', [Validators.required, Validators.maxLength(10)]],
    tower: [''],
    residentName: ['', [Validators.required, Validators.maxLength(50)]],
    mobile: ['', [Validators.required, Validators.pattern(/^[0-9+ -]{8,16}$/)]],
    proofFileName: ['']
  });

  close(): void {
    this.dialogRef.close({});
  }

  onProofSelected(files: FileList | null): void {
    const name = files && files.length ? files[0]!.name : '';
    this.form.patchValue({ proofFileName: name });
  }

  submit(): void {
    this.form.markAllAsTouched();
    if (this.form.invalid) return;

    const submitted: SocietyJoinRequest = {
      societyId: this.data.society.id,
      societyName: this.data.society.name,
      inviteCode: (this.form.getRawValue().inviteCode ?? '').trim(),
      flatNumber: (this.form.getRawValue().flatNumber ?? '').trim(),
      tower: (this.form.getRawValue().tower ?? '').trim() || undefined,
      residentName: (this.form.getRawValue().residentName ?? '').trim(),
      mobile: (this.form.getRawValue().mobile ?? '').trim(),
      proofFileName: (this.form.getRawValue().proofFileName ?? '').trim() || undefined
    };

    this.dialogRef.close({ submitted });
  }
}

