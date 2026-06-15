import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { PageHeaderComponent } from '../../../layout/components/page-header/page-header';
import { seedSocietyDashboard } from '../../society.mock';
import { SocietyEvent } from '../../society.models';

@Component({
  selector: 'app-society-admin-events-page',
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatSnackBarModule,
    MatFormFieldModule,
    MatInputModule,
    PageHeaderComponent
  ],
  templateUrl: './society-admin-events.html',
  styleUrl: './society-admin-events.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class SocietyAdminEventsPageComponent {
  private readonly fb = inject(FormBuilder);
  private readonly snackBar = inject(MatSnackBar);

  readonly title = 'Society Events';
  readonly subtitle = 'Manage society events (frontend-only).';
  readonly icon = 'event';

  readonly events = signal<SocietyEvent[]>(seedSocietyDashboard().events);

  readonly upcoming = computed(() => [...this.events()].sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime()));

  readonly form = this.fb.group({
    title: ['', [Validators.required, Validators.maxLength(60)]],
    when: ['', [Validators.required, Validators.maxLength(40)]],
    where: ['', [Validators.required, Validators.maxLength(40)]]
  });

  create(): void {
    this.form.markAllAsTouched();
    if (this.form.invalid) return;
    const v = this.form.value;
    const created: SocietyEvent = {
      id: crypto.randomUUID(),
      title: (v.title ?? '').trim(),
      when: (v.when ?? '').trim(),
      where: (v.where ?? '').trim(),
      createdAt: new Date()
    };
    this.events.set([created, ...this.events()]);
    this.form.reset();
    this.snackBar.open('Event created (mock).', 'OK', { duration: 1400 });
  }

  remove(e: SocietyEvent): void {
    this.events.set(this.events().filter((x) => x.id !== e.id));
    this.snackBar.open('Event removed (mock).', 'OK', { duration: 1300 });
  }
}

