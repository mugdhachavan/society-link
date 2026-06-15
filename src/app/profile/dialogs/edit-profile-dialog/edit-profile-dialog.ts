import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatDialogModule, MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { UserProfile } from '../../profile.models';

export interface EditProfileDialogData {
  profile: UserProfile;
}

@Component({
  selector: 'app-edit-profile-dialog',
  imports: [
    CommonModule,
    FormsModule,
    MatDialogModule,
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatIconModule
  ],
  templateUrl: './edit-profile-dialog.html',
  styleUrl: './edit-profile-dialog.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class EditProfileDialogComponent {
  private readonly ref = inject(MatDialogRef<EditProfileDialogComponent>);
  readonly data = inject<EditProfileDialogData>(MAT_DIALOG_DATA);

  draft: UserProfile = structuredClone(this.data.profile);

  close(): void {
    this.ref.close();
  }

  save(): void {
    this.ref.close({ saved: this.draft });
  }
}
