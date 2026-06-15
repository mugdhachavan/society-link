import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatSelectModule } from '@angular/material/select';
import { MatTabsModule } from '@angular/material/tabs';
import { MatTooltipModule } from '@angular/material/tooltip';
import { FEATURE_CARDS, SOCIETY_POST_CATEGORIES } from '../../society.constants';
import { seedSocietyDashboard } from '../../society.mock';
import {
  MemberApprovalRequest,
  SocietyAnnouncement,
  SocietyComplaint,
  SocietyPoll,
  SocietyPost,
  SocietyUser
} from '../../society.models';
import { SocietyAdminControlsComponent } from '../../components/society-admin-controls/society-admin-controls';
import { SocietyAnnouncementComponent } from '../../components/society-announcement/society-announcement';
import { SocietyComplaintCardComponent } from '../../components/society-complaint-card/society-complaint-card';
import { SocietyMemberListComponent } from '../../components/society-member-list/society-member-list';
import { SocietyPollComponent } from '../../components/society-poll/society-poll';
import { SocietyPostCardComponent } from '../../components/society-post-card/society-post-card';

@Component({
  selector: 'app-society-dashboard',
  imports: [
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatFormFieldModule,
    MatSelectModule,
    MatTabsModule,
    MatSnackBarModule,
    MatTooltipModule,
    MatMenuModule,
    SocietyAdminControlsComponent,
    SocietyAnnouncementComponent,
    SocietyPostCardComponent,
    SocietyPollComponent,
    SocietyComplaintCardComponent,
    SocietyMemberListComponent
  ],
  templateUrl: './society-dashboard.html',
  styleUrl: './society-dashboard.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class SocietyDashboardComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly snackBar = inject(MatSnackBar);

  readonly isSocietyAdmin = signal<boolean>(true);

  private readonly seed = seedSocietyDashboard();

  readonly society = signal(this.seed.society);
  readonly members = signal<SocietyUser[]>(this.seed.members);
  readonly approvalRequests = signal<MemberApprovalRequest[]>(this.seed.approvalRequests);
  readonly announcements = signal<SocietyAnnouncement[]>(this.seed.announcements);
  readonly posts = signal<SocietyPost[]>(this.seed.posts);
  readonly polls = signal<SocietyPoll[]>(this.seed.polls);
  readonly complaints = signal<SocietyComplaint[]>(this.seed.complaints);
  readonly events = signal(this.seed.events);

  readonly postCategory = signal<(typeof SOCIETY_POST_CATEGORIES)[number] | 'All'>('All');
  readonly filteredPosts = computed(() => {
    const cat = this.postCategory();
    return this.posts()
      .filter((p) => (cat === 'All' ? true : p.category === cat))
      .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
  });

  readonly features = FEATURE_CARDS;

  back(): void {
    void this.router.navigate(['/app/societies']);
  }

  setCategory(cat: string): void {
    this.postCategory.set(cat as any);
  }

  reportPost(_: SocietyPost): void {
    this.snackBar.open('Post reported (mock).', 'OK', { duration: 1500 });
  }

  removePost(p: SocietyPost): void {
    this.posts.set(this.posts().filter((x) => x.id !== p.id));
    this.snackBar.open('Post removed (mock).', 'OK', { duration: 1500 });
  }

  vote(ev: { pollId: string; optionId: string }): void {
    this.polls.set(
      this.polls().map((p) => {
        if (p.id !== ev.pollId) return p;
        if (p.viewerVotedOptionId) return p;
        return {
          ...p,
          viewerVotedOptionId: ev.optionId,
          options: p.options.map((o) => (o.id === ev.optionId ? { ...o, votes: o.votes + 1 } : o))
        };
      })
    );
    this.snackBar.open('Vote recorded (mock).', 'OK', { duration: 1400 });
  }

  resolveComplaint(c: SocietyComplaint): void {
    this.complaints.set(this.complaints().map((x) => (x.id === c.id ? { ...x, status: 'Resolved' } : x)));
    this.snackBar.open('Complaint resolved (mock).', 'OK', { duration: 1500 });
  }

  approveMember(r: MemberApprovalRequest): void {
    this.approvalRequests.set(this.approvalRequests().filter((x) => x.id !== r.id));
    this.members.set([
      { id: crypto.randomUUID(), name: r.residentName, flat: r.flat, tower: r.tower, verified: false, role: 'member' },
      ...this.members()
    ]);
    this.snackBar.open('Member approved (mock).', 'OK', { duration: 1500 });
  }

  removeMember(m: SocietyUser): void {
    this.members.set(this.members().filter((x) => x.id !== m.id));
    this.snackBar.open('Member removed (mock).', 'OK', { duration: 1500 });
  }

  addAnnouncement(a: SocietyAnnouncement): void {
    this.announcements.set([a, ...this.announcements()]);
  }

  addPoll(p: SocietyPoll): void {
    this.polls.set([p, ...this.polls()]);
  }

  addPost(p: SocietyPost): void {
    this.posts.set([p, ...this.posts()]);
  }
}
