import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { HELP_CATEGORIES, HELP_URGENCY } from '../../local-help.constants';
import { ContactPreference, HelpCategory, HelpRequest, HelpUrgency, VisibilityRange } from '../../local-help.models';

export interface CreateHelpRequestDialogData {
  currentUserName: string;
  areas: string[];
}

export interface CreateHelpRequestDialogResult {
  created?: HelpRequest;
}

const CONTACT_PREFS: ContactPreference[] = ['Chat only', 'Show mobile after request accepted', 'Email', 'No direct contact'];
const VISIBILITY: VisibilityRange[] = ['Society only', '1 km', '3 km', '5 km'];

@Component({
  selector: 'app-create-help-request-dialog',
  imports: [
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatIconModule,
    ReactiveFormsModule
  ],
  templateUrl: './create-help-request-dialog.html',
  styleUrl: './create-help-request-dialog.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class CreateHelpRequestDialogComponent {
  private readonly fb = inject(FormBuilder);
  private readonly dialogRef = inject(MatDialogRef<CreateHelpRequestDialogComponent, CreateHelpRequestDialogResult>);
  protected readonly data = inject<CreateHelpRequestDialogData>(MAT_DIALOG_DATA);

  protected readonly categories = HELP_CATEGORIES;
  protected readonly urgencies = HELP_URGENCY;
  protected readonly contactPrefs = CONTACT_PREFS;
  protected readonly visibilityRanges = VISIBILITY;

  readonly form = this.fb.group({
    title: ['', [Validators.required, Validators.maxLength(70)]],
    category: [null as HelpCategory | null, [Validators.required]],
    urgency: [null as HelpUrgency | null, [Validators.required]],
    area: [null as string | null, [Validators.required]],
    preferredTime: [''],
    description: ['', [Validators.required, Validators.maxLength(260)]],
    contactPreference: [null as ContactPreference | null, [Validators.required]],
    visibility: ['Society only' as VisibilityRange, [Validators.required]]
  });

  close(): void {
    this.dialogRef.close({});
  }

  submit(): void {
    this.form.markAllAsTouched();
    if (this.form.invalid) return;

    const created: HelpRequest = {
      id: crypto.randomUUID(),
      title: (this.form.value.title ?? '').trim(),
      category: this.form.value.category as HelpCategory,
      urgency: this.form.value.urgency as HelpUrgency,
      area: this.form.value.area as string,
      preferredTime: (this.form.value.preferredTime ?? '').trim() || undefined,
      description: (this.form.value.description ?? '').trim(),
      status: 'Open',
      postedAt: new Date(),
      postedBy: { name: this.data.currentUserName, verified: true },
      contactPreference: this.form.value.contactPreference as ContactPreference,
      visibility: this.form.value.visibility as VisibilityRange
    };

    this.dialogRef.close({ created });
  }
}

