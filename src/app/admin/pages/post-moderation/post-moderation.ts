import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatChipsModule } from '@angular/material/chips';
import { PageHeaderComponent } from '../../../layout/components/page-header/page-header';
import { AdminTableComponent } from '../../components/admin-table/admin-table';
import { ModerationItem } from '../../admin.models';
import { seedModerationQueue } from '../../admin.mock';

@Component({
  selector: 'app-post-moderation',
  imports: [CommonModule, MatCardModule, MatButtonModule, MatIconModule, MatSnackBarModule, MatChipsModule, PageHeaderComponent, AdminTableComponent],
  templateUrl: './post-moderation.html',
  styleUrl: './post-moderation.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class PostModerationComponent {
  private readonly snackBar = inject(MatSnackBar);

  readonly title = 'Moderation';
  readonly subtitle = 'Review reported posts and take action (frontend-only).';
  readonly icon = 'gavel';

  readonly search = signal('');
  readonly statusFilter = signal<string | null>(null);
  readonly items = signal<ModerationItem[]>(seedModerationQueue());

  readonly filtered = computed(() => {
    const q = this.search().trim().toLowerCase();
    const st = this.statusFilter();
    return this.items()
      .filter((i) => (st ? i.status === st : true))
      .filter((i) => {
        if (!q) return true;
        const hay = `${i.content} ${i.postedBy} ${i.category} ${i.topReason} ${i.status}`.toLowerCase();
        return hay.includes(q);
      })
      .sort((a, b) => b.reportCount - a.reportCount);
  });

  setSearch(v: string): void {
    this.search.set(v ?? '');
  }

  setStatus(v: string | null): void {
    this.statusFilter.set(v);
  }

  keep(i: ModerationItem): void {
    this.items.set(this.items().map((x) => (x.id === i.id ? { ...x, status: 'Kept' } : x)));
    this.snackBar.open('Kept post (mock).', 'OK', { duration: 1400 });
  }

  remove(i: ModerationItem): void {
    this.items.set(this.items().map((x) => (x.id === i.id ? { ...x, status: 'Removed' } : x)));
    this.snackBar.open('Removed post (mock).', 'OK', { duration: 1400 });
  }

  warn(i: ModerationItem): void {
    this.snackBar.open(`Warned ${i.postedBy} (mock).`, 'OK', { duration: 1400 });
  }

  block(i: ModerationItem): void {
    this.snackBar.open(`Blocked ${i.postedBy} (mock).`, 'OK', { duration: 1400 });
  }
}

