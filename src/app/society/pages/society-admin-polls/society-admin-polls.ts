import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { PageHeaderComponent } from '../../../layout/components/page-header/page-header';
import { seedSocietyDashboard } from '../../society.mock';
import { SocietyPoll } from '../../society.models';
import { SocietyPollComponent } from '../../components/society-poll/society-poll';

@Component({
  selector: 'app-society-admin-polls-page',
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatSnackBarModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    PageHeaderComponent,
    SocietyPollComponent
  ],
  templateUrl: './society-admin-polls.html',
  styleUrl: './society-admin-polls.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class SocietyAdminPollsPageComponent {
  private readonly fb = inject(FormBuilder);
  private readonly snackBar = inject(MatSnackBar);

  readonly title = 'Polls';
  readonly subtitle = 'Run community polls (frontend-only).';
  readonly icon = 'poll';

  readonly polls = signal<SocietyPoll[]>(seedSocietyDashboard().polls);

  readonly active = computed(() => this.polls().filter((p) => new Date().getTime() <= p.expiresAt.getTime()).length);

  readonly form = this.fb.group({
    question: ['', [Validators.required, Validators.maxLength(80)]],
    optionA: ['', [Validators.required, Validators.maxLength(40)]],
    optionB: ['', [Validators.required, Validators.maxLength(40)]],
    optionC: [''],
    expiresInDays: [4, [Validators.required, Validators.min(1), Validators.max(30)]]
  });

  create(): void {
    this.form.markAllAsTouched();
    if (this.form.invalid) return;
    const v = this.form.value;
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
    this.polls.set([created, ...this.polls()]);
    this.form.reset({ expiresInDays: 4 });
    this.snackBar.open('Poll created (mock).', 'OK', { duration: 1400 });
  }

  vote(ev: { pollId: string; optionId: string }): void {
    this.polls.set(
      this.polls().map((p) => {
        if (p.id !== ev.pollId) return p;
        if (p.viewerVotedOptionId) return p;
        return { ...p, viewerVotedOptionId: ev.optionId, options: p.options.map((o) => (o.id === ev.optionId ? { ...o, votes: o.votes + 1 } : o)) };
      })
    );
    this.snackBar.open('Vote recorded (mock).', 'OK', { duration: 1200 });
  }

  expire(p: SocietyPoll): void {
    this.polls.set(this.polls().map((x) => (x.id === p.id ? { ...x, expiresAt: new Date(Date.now() - 60_000) } : x)));
    this.snackBar.open('Poll expired (mock).', 'OK', { duration: 1200 });
  }
}

