import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { EVENT_CATEGORIES } from '../../events.constants';
import { EventCategory, EventItem, EventVisibility } from '../../events.models';

export interface CreateEventDialogData {
  currentUserName: string;
}

export interface CreateEventDialogResult {
  created?: EventItem;
}

const VISIBILITY: EventVisibility[] = ['Public local', 'Society only', 'Business customers', 'Invite only'];

@Component({
  selector: 'app-create-event-dialog',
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
  templateUrl: './create-event-dialog.html',
  styleUrl: './create-event-dialog.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class CreateEventDialogComponent {
  private readonly fb = inject(FormBuilder);
  private readonly dialogRef = inject(MatDialogRef<CreateEventDialogComponent, CreateEventDialogResult>);
  protected readonly data = inject<CreateEventDialogData>(MAT_DIALOG_DATA);

  protected readonly categories = EVENT_CATEGORIES;
  protected readonly visibility = VISIBILITY;

  readonly form = this.fb.group({
    title: ['', [Validators.required, Validators.maxLength(70)]],
    category: [null as EventCategory | null, [Validators.required]],
    date: [null as Date | null, [Validators.required]],
    startTime: ['', [Validators.required]],
    endTime: ['', [Validators.required]],
    location: ['', [Validators.required, Validators.maxLength(90)]],
    organizer: [this.data.currentUserName, [Validators.required, Validators.maxLength(60)]],
    maxParticipants: [20, [Validators.required, Validators.min(1), Validators.max(500)]],
    visibility: ['Public local' as EventVisibility, [Validators.required]],
    description: ['', [Validators.maxLength(260)]],
    imageName: ['']
  });

  close(): void {
    this.dialogRef.close({});
  }

  onImageSelected(files: FileList | null): void {
    const name = files && files.length ? files[0]!.name : '';
    this.form.patchValue({ imageName: name });
  }

  submit(): void {
    this.form.markAllAsTouched();
    if (this.form.invalid) return;

    const v = this.form.value;
    const date = v.date as Date;
    const created: EventItem = {
      id: crypto.randomUUID(),
      title: (v.title ?? '').trim(),
      category: v.category as EventCategory,
      dateISO: date.toISOString(),
      startTime: v.startTime as string,
      endTime: v.endTime as string,
      location: (v.location ?? '').trim(),
      organizer: (v.organizer ?? '').trim(),
      maxParticipants: Number(v.maxParticipants ?? 1),
      joinedCount: 0,
      visibility: v.visibility as EventVisibility,
      description: (v.description ?? '').trim() || undefined,
      imageUrl: undefined,
      icon: undefined,
      joinedByMe: false,
      interestedByMe: false
    };

    this.dialogRef.close({ created });
  }
}

