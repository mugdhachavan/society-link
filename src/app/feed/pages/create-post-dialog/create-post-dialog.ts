import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { FeedCategory, FeedPost, FeedVisibility } from '../../models/feed.models';

type DialogData = {
  category: FeedCategory | null;
  areas: string[];
};

@Component({
  selector: 'app-create-post-dialog',
  imports: [
    MatDialogModule,
    ReactiveFormsModule,
    MatButtonModule,
    MatCardModule,
    MatFormFieldModule,
    MatIconModule,
    MatInputModule,
    MatSelectModule,
    MatSnackBarModule
  ],
  templateUrl: './create-post-dialog.html',
  styleUrl: './create-post-dialog.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class CreatePostDialogComponent {
  private readonly fb = inject(FormBuilder);
  readonly data = inject<DialogData>(MAT_DIALOG_DATA);
  private readonly ref = inject(MatDialogRef<CreatePostDialogComponent>);
  private readonly snackBar = inject(MatSnackBar);

  readonly categories: { key: FeedCategory; label: string }[] = [
    { key: 'general', label: 'General' },
    { key: 'activity', label: 'Activity' },
    { key: 'help', label: 'Help Needed' },
    { key: 'recommendation', label: 'Recommendation' },
    { key: 'alert', label: 'Alert' },
    { key: 'business', label: 'Business' },
    { key: 'event', label: 'Event' },
    { key: 'buySell', label: 'Buy/Sell' },
    { key: 'society', label: 'Society' }
  ];

  readonly visibilities: { key: FeedVisibility; label: string }[] = [
    { key: '1km', label: '1 km' },
    { key: '3km', label: '3 km' },
    { key: '5km', label: '5 km' },
    { key: 'society', label: 'Society only' },
    { key: 'publicArea', label: 'Public local area' }
  ];

  readonly priorities = [
    { key: 'low', label: 'Low' },
    { key: 'medium', label: 'Medium' },
    { key: 'high', label: 'High' }
  ] as const;

  readonly form = this.fb.nonNullable.group({
    category: this.fb.nonNullable.control<FeedCategory>(this.data.category ?? 'general', [Validators.required]),
    title: this.fb.nonNullable.control(''),
    description: this.fb.nonNullable.control('', [Validators.required, Validators.minLength(10)]),
    area: this.fb.nonNullable.control(this.data.areas[0] ?? 'Bandra East', [Validators.required]),
    visibility: this.fb.nonNullable.control<FeedVisibility>('3km', [Validators.required]),
    priority: this.fb.nonNullable.control<'low' | 'medium' | 'high'>('medium'),
    imageDataUrl: this.fb.control<string | null>(null)
  });

  get showPriority(): boolean {
    return this.form.controls.category.value === 'alert';
  }

  onFileSelected(file: File | null): void {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      this.form.patchValue({ imageDataUrl: String(reader.result ?? '') });
    };
    reader.readAsDataURL(file);
  }

  removeImage(): void {
    this.form.patchValue({ imageDataUrl: null });
  }

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const v = this.form.getRawValue();
    const post: FeedPost = {
      id: `new_${Math.random().toString(16).slice(2)}`,
      category: v.category,
      title: v.title?.trim() || undefined,
      description: v.description.trim(),
      area: v.area,
      createdAt: new Date(),
      visibility: v.visibility,
      imageDataUrl: v.imageDataUrl,
      priority: v.category === 'alert' ? v.priority : undefined,
      user: { name: 'You', verified: true, avatarText: 'Y' },
      stats: { likes: 0, comments: 0 },
      viewerState: { liked: false, saved: false }
    };

    this.snackBar.open('Posting…', 'OK', { duration: 900 });
    this.ref.close(post);
  }
}
