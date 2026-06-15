import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { PageHeaderComponent } from '../../../layout/components/page-header/page-header';
import { seedSocietyDashboard } from '../../society.mock';
import { MemberApprovalRequest, SocietyComplaint, SocietyUser } from '../../society.models';
import { SocietyAnnouncementComponent } from '../../components/society-announcement/society-announcement';
import { SocietyComplaintCardComponent } from '../../components/society-complaint-card/society-complaint-card';
import { SocietyMemberListComponent } from '../../components/society-member-list/society-member-list';
import { SocietyPollComponent } from '../../components/society-poll/society-poll';

@Component({
  selector: 'app-society-admin-dashboard-page',
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatSnackBarModule,
    PageHeaderComponent,
    SocietyAnnouncementComponent,
    SocietyPollComponent,
    SocietyComplaintCardComponent,
    SocietyMemberListComponent
  ],
  templateUrl: './society-admin-dashboard.html',
  styleUrl: './society-admin-dashboard.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class SocietyAdminDashboardPageComponent {
  private readonly router = inject(Router);
  private readonly snackBar = inject(MatSnackBar);

  readonly title = 'Society Dashboard';
  readonly subtitle = 'Society overview for admins (frontend-only).';
  readonly icon = 'dashboard';

  private readonly seed = seedSocietyDashboard();
  readonly society = signal(this.seed.society);
  readonly members = signal<SocietyUser[]>(this.seed.members);
  readonly approvalRequests = signal<MemberApprovalRequest[]>(this.seed.approvalRequests);
  readonly announcements = signal(this.seed.announcements);
  readonly polls = signal(this.seed.polls);
  readonly complaints = signal(this.seed.complaints);
  readonly events = signal(this.seed.events);

  readonly stats = computed(() => {
    const m = this.members().length;
    const pending = this.approvalRequests().length;
    const openComplaints = this.complaints().filter((c) => c.status !== 'Resolved').length;
    const activePolls = this.polls().filter((p) => new Date().getTime() <= p.expiresAt.getTime()).length;
    const upcomingEvents = this.events().length;
    return { m, pending, openComplaints, activePolls, upcomingEvents };
  });

  go(path: string): void {
    void this.router.navigateByUrl(path);
  }

  approveMember(r: MemberApprovalRequest): void {
    this.approvalRequests.set(this.approvalRequests().filter((x) => x.id !== r.id));
    this.members.set([
      { id: crypto.randomUUID(), name: r.residentName, flat: r.flat, tower: r.tower, verified: false, role: 'member' },
      ...this.members()
    ]);
    this.snackBar.open('Member approved (mock).', 'OK', { duration: 1400 });
  }

  removeMember(m: SocietyUser): void {
    this.members.set(this.members().filter((x) => x.id !== m.id));
    this.snackBar.open('Member removed (mock).', 'OK', { duration: 1400 });
  }

  resolveComplaint(c: SocietyComplaint): void {
    this.complaints.set(this.complaints().map((x) => (x.id === c.id ? { ...x, status: 'Resolved' } : x)));
    this.snackBar.open('Complaint resolved (mock).', 'OK', { duration: 1400 });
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
}

