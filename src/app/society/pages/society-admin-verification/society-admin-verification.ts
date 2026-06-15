import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatTableModule } from '@angular/material/table';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { PageHeaderComponent } from '../../../layout/components/page-header/page-header';
import { seedSocietyDashboard } from '../../society.mock';
import { MemberApprovalRequest, SocietyUser } from '../../society.models';

@Component({
  selector: 'app-society-admin-verification-page',
  imports: [
    CommonModule,
    DatePipe,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatSnackBarModule,
    MatTableModule,
    MatFormFieldModule,
    MatInputModule,
    PageHeaderComponent
  ],
  templateUrl: './society-admin-verification.html',
  styleUrl: './society-admin-verification.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class SocietyAdminVerificationPageComponent {
  private readonly snackBar = inject(MatSnackBar);

  readonly title = 'Verification Requests';
  readonly subtitle = 'Approve residents (frontend-only).';
  readonly icon = 'fact_check';

  private readonly seed = seedSocietyDashboard();
  readonly members = signal<SocietyUser[]>(this.seed.members);
  readonly requests = signal<MemberApprovalRequest[]>(this.seed.approvalRequests);
  readonly query = signal('');

  readonly columns = ['residentName', 'flat', 'mobileMasked', 'createdAt', 'actions'] as const;

  readonly filtered = computed(() => {
    const q = this.query().trim().toLowerCase();
    const items = this.requests().sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
    if (!q) return items;
    return items.filter((r) => `${r.residentName} ${r.flat} ${r.tower ?? ''} ${r.mobileMasked}`.toLowerCase().includes(q));
  });

  setQuery(v: string): void {
    this.query.set(v);
  }

  approve(r: MemberApprovalRequest): void {
    this.requests.set(this.requests().filter((x) => x.id !== r.id));
    this.members.set([
      { id: crypto.randomUUID(), name: r.residentName, flat: r.flat, tower: r.tower, verified: false, role: 'member' },
      ...this.members()
    ]);
    this.snackBar.open('Approved (mock).', 'OK', { duration: 1300 });
  }

  reject(r: MemberApprovalRequest): void {
    this.requests.set(this.requests().filter((x) => x.id !== r.id));
    this.snackBar.open('Rejected (mock).', 'OK', { duration: 1300 });
  }
}

