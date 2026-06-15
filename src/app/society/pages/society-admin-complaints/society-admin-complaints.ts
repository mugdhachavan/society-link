import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatTabChangeEvent, MatTabsModule } from '@angular/material/tabs';
import { PageHeaderComponent } from '../../../layout/components/page-header/page-header';
import { seedSocietyDashboard } from '../../society.mock';
import { ComplaintStatus, SocietyComplaint } from '../../society.models';
import { SocietyComplaintCardComponent } from '../../components/society-complaint-card/society-complaint-card';

type ComplaintsTab = 'Open' | 'In Progress' | 'Resolved' | 'All';

@Component({
  selector: 'app-society-admin-complaints-page',
  imports: [
    CommonModule,
    MatCardModule,
    MatTabsModule,
    MatButtonModule,
    MatIconModule,
    MatSnackBarModule,
    PageHeaderComponent,
    SocietyComplaintCardComponent
  ],
  templateUrl: './society-admin-complaints.html',
  styleUrl: './society-admin-complaints.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class SocietyAdminComplaintsPageComponent {
  private readonly snackBar = inject(MatSnackBar);

  readonly title = 'Complaints';
  readonly subtitle = 'Track and resolve issues (frontend-only).';
  readonly icon = 'report_problem';

  readonly tab = signal<ComplaintsTab>('Open');
  readonly complaints = signal<SocietyComplaint[]>(seedSocietyDashboard().complaints);

  readonly counts = computed(() => {
    const all = this.complaints();
    const by = (s: ComplaintStatus) => all.filter((c) => c.status === s).length;
    return { all: all.length, open: by('Open'), prog: by('In Progress'), res: by('Resolved') };
  });

  readonly filtered = computed(() => {
    const t = this.tab();
    const items = this.complaints();
    if (t === 'All') return items;
    return items.filter((c) => c.status === t).sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
  });

  onTab(ev: MatTabChangeEvent): void {
    const next: ComplaintsTab = ev.index === 1 ? 'In Progress' : ev.index === 2 ? 'Resolved' : ev.index === 3 ? 'All' : 'Open';
    this.tab.set(next);
  }

  resolve(c: SocietyComplaint): void {
    this.complaints.set(this.complaints().map((x) => (x.id === c.id ? { ...x, status: 'Resolved' } : x)));
    this.snackBar.open('Complaint resolved (mock).', 'OK', { duration: 1400 });
  }

  setInProgress(c: SocietyComplaint): void {
    this.complaints.set(this.complaints().map((x) => (x.id === c.id ? { ...x, status: 'In Progress' } : x)));
    this.snackBar.open('Marked in progress (mock).', 'OK', { duration: 1300 });
  }
}

