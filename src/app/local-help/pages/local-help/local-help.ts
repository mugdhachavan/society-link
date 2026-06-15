import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { MatBadgeModule } from '@angular/material/badge';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatTooltipModule } from '@angular/material/tooltip';
import { HelpFilterComponent } from '../../components/help-filter/help-filter';
import { HelpRequestCardComponent } from '../../components/help-request-card/help-request-card';
import { RecommendationCardComponent } from '../../components/recommendation-card/recommendation-card';
import { DEFAULT_HELP_FILTERS } from '../../local-help.constants';
import { HelpFilters, HelpRequest, RecommendationPost } from '../../local-help.models';
import { CreateHelpRequestDialogComponent } from '../../dialogs/create-help-request-dialog/create-help-request-dialog';
import { ReplyHelpDialogComponent } from '../../dialogs/reply-help-dialog/reply-help-dialog';

@Component({
  selector: 'app-local-help',
  imports: [
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatDialogModule,
    MatSnackBarModule,
    MatTooltipModule,
    MatBadgeModule,
    HelpFilterComponent,
    HelpRequestCardComponent,
    RecommendationCardComponent
  ],
  templateUrl: './local-help.html',
  styleUrl: './local-help.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class LocalHelpComponent {
  private readonly dialog = inject(MatDialog);
  private readonly snackBar = inject(MatSnackBar);

  readonly pageTitle = 'Local Help & Recommendations';
  readonly subtitle = 'Ask for help, share trusted contacts, and support neighbours nearby.';

  readonly currentUserName = 'You';
  readonly areas = ['Bandra East', 'Khar West', 'Santacruz', 'Kurla', 'Dadar'];

  readonly filters = signal<HelpFilters>(DEFAULT_HELP_FILTERS);
  readonly helpRequests = signal<HelpRequest[]>(this.seedHelpRequests());
  readonly recommendations = signal<RecommendationPost[]>(this.seedRecommendations());

  readonly filteredHelp = computed(() => {
    const f = this.filters();
    return this.helpRequests()
      .filter((r) => {
        if (f.category !== 'Any' && r.category !== f.category) return false;
        if (f.urgency !== 'Any' && r.urgency !== f.urgency) return false;
        if (f.status !== 'Any' && r.status !== f.status) return false;
        return true;
      })
      .sort((a, b) => b.postedAt.getTime() - a.postedAt.getTime());
  });

  readonly openRequestsCount = computed(() => this.helpRequests().filter((r) => r.status === 'Open').length);
  readonly emergencyCount = computed(() => this.helpRequests().filter((r) => r.urgency === 'Emergency' && r.status !== 'Solved').length);
  readonly solvedTodayCount = computed(() => {
    const start = new Date();
    start.setHours(0, 0, 0, 0);
    return this.helpRequests().filter((r) => r.status === 'Solved' && r.postedAt.getTime() >= start.getTime()).length;
  });
  readonly recommendationsSharedCount = computed(() => this.recommendations().length);

  setFilters(value: HelpFilters): void {
    this.filters.set(value);
  }

  openCreateHelpRequest(): void {
    const ref = this.dialog.open(CreateHelpRequestDialogComponent, {
      width: '760px',
      maxWidth: '95vw',
      maxHeight: '92vh',
      panelClass: 'sl-help-dialog',
      data: { currentUserName: this.currentUserName, areas: this.areas }
    });

    ref.afterClosed().subscribe((res) => {
      const created = res?.created;
      if (!created) return;
      this.helpRequests.set([created, ...this.helpRequests()]);
      this.snackBar.open('Help request created (mock).', 'OK', { duration: 1800 });
    });
  }

  onReplyHelp(req: HelpRequest): void {
    const ref = this.dialog.open(ReplyHelpDialogComponent, {
      width: '560px',
      maxWidth: '95vw',
      panelClass: 'sl-help-dialog',
      data: { mode: 'help', helpRequest: req }
    });
    ref.afterClosed().subscribe((res) => {
      if (!res?.sent) return;
      this.helpRequests.set(
        this.helpRequests().map((r) => {
          if (r.id !== req.id) return r;
          if (r.status === 'Open') return { ...r, status: 'In Progress' };
          return r;
        })
      );
      this.snackBar.open('Reply sent (mock).', 'OK', { duration: 1600 });
    });
  }

  onSaveHelp(req: HelpRequest): void {
    let saved = false;
    this.helpRequests.set(
      this.helpRequests().map((r) => {
        if (r.id !== req.id) return r;
        saved = !r.saved;
        return { ...r, saved };
      })
    );
    this.snackBar.open(saved ? 'Saved.' : 'Removed from saved.', 'OK', { duration: 1400 });
  }

  onMarkSolved(req: HelpRequest): void {
    this.helpRequests.set(this.helpRequests().map((r) => (r.id === req.id ? { ...r, status: 'Solved', solvedByMe: true } : r)));
    this.snackBar.open('Marked as solved (mock).', 'OK', { duration: 1500 });
  }

  onReportHelp(_req: HelpRequest): void {
    this.snackBar.open('Report submitted (mock).', 'OK', { duration: 1500 });
  }

  onReplyRecommendation(post: RecommendationPost): void {
    const ref = this.dialog.open(ReplyHelpDialogComponent, {
      width: '560px',
      maxWidth: '95vw',
      panelClass: 'sl-help-dialog',
      data: { mode: 'recommendation', recommendation: post }
    });
    ref.afterClosed().subscribe((res) => {
      if (!res?.sent) return;
      this.recommendations.set(
        this.recommendations().map((p) => (p.id === post.id ? { ...p, suggestedAnswers: p.suggestedAnswers + 1 } : p))
      );
      this.snackBar.open('Reply added (mock).', 'OK', { duration: 1600 });
    });
  }

  onSaveRecommendation(post: RecommendationPost): void {
    let saved = false;
    this.recommendations.set(
      this.recommendations().map((p) => {
        if (p.id !== post.id) return p;
        saved = !p.saved;
        return { ...p, saved };
      })
    );
    this.snackBar.open(saved ? 'Saved.' : 'Removed from saved.', 'OK', { duration: 1400 });
  }

  onUpvoteRecommendation(post: RecommendationPost): void {
    this.recommendations.set(this.recommendations().map((p) => (p.id === post.id ? { ...p, upvotes: p.upvotes + 1 } : p)));
    this.snackBar.open('Upvoted (mock).', 'OK', { duration: 1200 });
  }

  private seedHelpRequests(): HelpRequest[] {
    const baseUser = (name: string, verified: boolean) => ({ name, verified });
    const minutesAgo = (m: number) => new Date(Date.now() - m * 60_000);

    return [
      {
        id: 'h1',
        title: 'Emergency: Need blood donor (O+) urgently',
        category: 'Blood Donor',
        urgency: 'Emergency',
        area: 'Bandra East',
        preferredTime: 'Now',
        description: 'Patient admitted at nearby hospital. Please reply if you can donate or share contacts.',
        status: 'Open',
        postedAt: minutesAgo(12),
        postedBy: baseUser('Society Admin', true),
        contactPreference: 'Chat only',
        visibility: '5 km'
      },
      {
        id: 'h2',
        title: 'Plumber needed for leaking kitchen sink',
        category: 'Plumber',
        urgency: 'High',
        area: 'Khar West',
        preferredTime: 'Today evening',
        description: 'Leak under sink. Need a trusted plumber recommendation or contact.',
        status: 'Open',
        postedAt: minutesAgo(42),
        postedBy: baseUser('Rohan', false),
        contactPreference: 'Show mobile after request accepted',
        visibility: '3 km'
      },
      {
        id: 'h3',
        title: 'Any reliable laptop repair shop nearby?',
        category: 'Laptop Repair',
        urgency: 'Medium',
        area: 'Santacruz',
        preferredTime: 'This weekend',
        description: 'Laptop fan making noise + overheating. Looking for trusted repair center.',
        status: 'In Progress',
        postedAt: minutesAgo(85),
        postedBy: baseUser('Meera', true),
        contactPreference: 'Email',
        visibility: '5 km',
        saved: true
      },
      {
        id: 'h4',
        title: 'Cook recommendation for 2 meals/day',
        category: 'Cook',
        urgency: 'Low',
        area: 'Bandra East',
        preferredTime: 'Mornings',
        description: 'Need a cook for simple veg meals. Please share trustworthy contacts.',
        status: 'Solved',
        postedAt: minutesAgo(160),
        postedBy: baseUser('Aisha', true),
        contactPreference: 'Chat only',
        visibility: 'Society only',
        solvedByMe: true
      }
    ];
  }

  private seedRecommendations(): RecommendationPost[] {
    const baseUser = (name: string, verified: boolean) => ({ name, verified });
    const minutesAgo = (m: number) => new Date(Date.now() - m * 60_000);

    return [
      {
        id: 'r1',
        question: 'Best cook near me?',
        category: 'Cook',
        area: 'Bandra East',
        postedAt: minutesAgo(28),
        postedBy: baseUser('Zara', false),
        suggestedAnswers: 6,
        upvotes: 19
      },
      {
        id: 'r2',
        question: 'Good dentist nearby?',
        area: 'Khar West',
        postedAt: minutesAgo(70),
        postedBy: baseUser('Nidhi', true),
        suggestedAnswers: 4,
        upvotes: 12,
        saved: true
      },
      {
        id: 'r3',
        question: 'Any tiffin service in Bandra East?',
        area: 'Bandra East',
        postedAt: minutesAgo(140),
        postedBy: baseUser('Arjun', true),
        suggestedAnswers: 9,
        upvotes: 33
      },
      {
        id: 'r4',
        question: 'Reliable laptop repair shop?',
        category: 'Laptop Repair',
        area: 'Santacruz',
        postedAt: minutesAgo(210),
        postedBy: baseUser('Meera', true),
        suggestedAnswers: 3,
        upvotes: 8
      }
    ];
  }
}

