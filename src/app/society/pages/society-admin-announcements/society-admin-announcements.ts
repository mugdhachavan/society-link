import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatSlideToggleChange, MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { PageHeaderComponent } from '../../../layout/components/page-header/page-header';
import { seedSocietyDashboard } from '../../society.mock';
import { SocietyAnnouncement } from '../../society.models';
import { SocietyAnnouncementComponent } from '../../components/society-announcement/society-announcement';

@Component({
  selector: 'app-society-admin-announcements-page',
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatSnackBarModule,
    MatSlideToggleModule,
    MatInputModule,
    MatFormFieldModule,
    PageHeaderComponent,
    SocietyAnnouncementComponent
  ],
  templateUrl: './society-admin-announcements.html',
  styleUrl: './society-admin-announcements.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class SocietyAdminAnnouncementsPageComponent {
  private readonly fb = inject(FormBuilder);
  private readonly snackBar = inject(MatSnackBar);

  readonly title = 'Announcements';
  readonly subtitle = 'Publish society notices (frontend-only).';
  readonly icon = 'campaign';

  readonly announcements = signal<SocietyAnnouncement[]>(seedSocietyDashboard().announcements);

  readonly pinnedFirst = computed(() =>
    [...this.announcements()].sort((a, b) => Number(!!b.pinned) - Number(!!a.pinned) || b.createdAt.getTime() - a.createdAt.getTime())
  );

  readonly form = this.fb.group({
    title: ['', [Validators.required, Validators.maxLength(60)]],
    body: ['', [Validators.required, Validators.maxLength(220)]],
    pinned: [false]
  });

  publish(): void {
    this.form.markAllAsTouched();
    if (this.form.invalid) return;
    const v = this.form.value;
    const created: SocietyAnnouncement = {
      id: crypto.randomUUID(),
      title: (v.title ?? '').trim(),
      body: (v.body ?? '').trim(),
      createdAt: new Date(),
      createdBy: 'Society Admin',
      pinned: !!v.pinned
    };
    this.announcements.set([created, ...this.announcements()]);
    this.form.reset({ pinned: false });
    this.snackBar.open('Announcement published (mock).', 'OK', { duration: 1400 });
  }

  togglePin(a: SocietyAnnouncement, ev: MatSlideToggleChange): void {
    this.announcements.set(this.announcements().map((x) => (x.id === a.id ? { ...x, pinned: ev.checked } : x)));
    this.snackBar.open(ev.checked ? 'Pinned (mock).' : 'Unpinned (mock).', 'OK', { duration: 1200 });
  }

  remove(a: SocietyAnnouncement): void {
    this.announcements.set(this.announcements().filter((x) => x.id !== a.id));
    this.snackBar.open('Announcement removed (mock).', 'OK', { duration: 1300 });
  }
}

