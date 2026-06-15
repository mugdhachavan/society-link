import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { SOCIETY_POST_CATEGORIES } from '../../society.constants';
import { SocietyAnnouncement, SocietyPoll, SocietyPost } from '../../society.models';

@Component({
  selector: 'app-society-admin-controls',
  imports: [
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatIconModule,
    MatSnackBarModule,
    ReactiveFormsModule
  ],
  templateUrl: './society-admin-controls.html',
  styleUrl: './society-admin-controls.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class SocietyAdminControlsComponent {
  private readonly fb = inject(FormBuilder);
  private readonly snackBar = inject(MatSnackBar);

  @Input() isAdmin = false;
  @Output() createAnnouncement = new EventEmitter<SocietyAnnouncement>();
  @Output() createPoll = new EventEmitter<SocietyPoll>();
  @Output() createPost = new EventEmitter<SocietyPost>();

  protected readonly categories = SOCIETY_POST_CATEGORIES;

  readonly annForm = this.fb.group({
    title: ['', [Validators.required, Validators.maxLength(60)]],
    body: ['', [Validators.required, Validators.maxLength(220)]]
  });

  readonly pollForm = this.fb.group({
    question: ['', [Validators.required, Validators.maxLength(80)]],
    optionA: ['', [Validators.required, Validators.maxLength(40)]],
    optionB: ['', [Validators.required, Validators.maxLength(40)]],
    optionC: [''],
    expiresInDays: [4, [Validators.required, Validators.min(1), Validators.max(30)]]
  });

  readonly postForm = this.fb.group({
    category: ['Notice Board' as (typeof SOCIETY_POST_CATEGORIES)[number], [Validators.required]],
    title: ['', [Validators.required, Validators.maxLength(60)]],
    body: ['', [Validators.required, Validators.maxLength(240)]]
  });

  submitAnnouncement(): void {
    if (!this.isAdmin) return;
    this.annForm.markAllAsTouched();
    if (this.annForm.invalid) return;
    const v = this.annForm.value;
    const created: SocietyAnnouncement = {
      id: crypto.randomUUID(),
      title: (v.title ?? '').trim(),
      body: (v.body ?? '').trim(),
      createdAt: new Date(),
      createdBy: 'Society Admin'
    };
    this.createAnnouncement.emit(created);
    this.annForm.reset();
    this.snackBar.open('Announcement created (mock).', 'OK', { duration: 1500 });
  }

  submitPoll(): void {
    if (!this.isAdmin) return;
    this.pollForm.markAllAsTouched();
    if (this.pollForm.invalid) return;
    const v = this.pollForm.value;
    const days = Number(v.expiresInDays ?? 4);
    const options = [
      { id: crypto.randomUUID(), label: (v.optionA ?? '').trim(), votes: 0 },
      { id: crypto.randomUUID(), label: (v.optionB ?? '').trim(), votes: 0 },
      ...(v.optionC?.trim() ? [{ id: crypto.randomUUID(), label: v.optionC.trim(), votes: 0 }] : [])
    ];
    const created: SocietyPoll = {
      id: crypto.randomUUID(),
      question: (v.question ?? '').trim(),
      options,
      expiresAt: new Date(Date.now() + days * 24 * 60 * 60 * 1000),
      createdAt: new Date(),
      createdBy: 'Society Admin'
    };
    this.createPoll.emit(created);
    this.pollForm.reset({ expiresInDays: 4 });
    this.snackBar.open('Poll created (mock).', 'OK', { duration: 1500 });
  }

  submitPost(): void {
    if (!this.isAdmin) return;
    this.postForm.markAllAsTouched();
    if (this.postForm.invalid) return;
    const v = this.postForm.value;
    const created: SocietyPost = {
      id: crypto.randomUUID(),
      category: v.category as SocietyPost['category'],
      title: (v.title ?? '').trim(),
      body: (v.body ?? '').trim(),
      createdAt: new Date(),
      createdBy: 'Society Admin',
      tags: ['Admin']
    };
    this.createPost.emit(created);
    this.postForm.reset({ category: 'Notice Board' as (typeof SOCIETY_POST_CATEGORIES)[number] });
    this.snackBar.open('Post created (mock).', 'OK', { duration: 1500 });
  }
}

