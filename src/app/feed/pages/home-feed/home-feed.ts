import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatTooltipModule } from '@angular/material/tooltip';
import { CategoryOption, FeedCategory, FeedPost } from '../../models/feed.models';
import { FeedFilterBarComponent } from '../../components/feed-filter-bar/feed-filter-bar';
import { PostCardComponent } from '../../components/post-card/post-card';
import { CreatePostDialogComponent } from '../create-post-dialog/create-post-dialog';
import { ReportPostDialogComponent } from '../report-post-dialog/report-post-dialog';

@Component({
  selector: 'app-home-feed',
  imports: [
    MatButtonModule,
    MatCardModule,
    MatDialogModule,
    MatIconModule,
    MatMenuModule,
    MatSnackBarModule,
    MatTooltipModule,
    FeedFilterBarComponent,
    PostCardComponent
  ],
  templateUrl: './home-feed.html',
  styleUrl: './home-feed.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class HomeFeedComponent {
  private readonly dialog = inject(MatDialog);
  private readonly snackBar = inject(MatSnackBar);

  readonly pageTitle = 'Nearby Feed';
  readonly locationSubtitle = 'Showing updates near Bandra East';

  readonly categories: CategoryOption[] = [
    { key: 'all', label: 'All', icon: 'apps' },
    { key: 'general', label: 'General', icon: 'chat' },
    { key: 'activity', label: 'Activity', icon: 'sports_handball' },
    { key: 'help', label: 'Help Needed', icon: 'volunteer_activism' },
    { key: 'recommendation', label: 'Recommendation', icon: 'thumb_up' },
    { key: 'alert', label: 'Alert', icon: 'warning' },
    { key: 'business', label: 'Business', icon: 'storefront' },
    { key: 'event', label: 'Event', icon: 'event' },
    { key: 'buySell', label: 'Buy/Sell', icon: 'shopping_bag' },
    { key: 'society', label: 'Society', icon: 'apartment' }
  ];

  readonly areas = ['All areas', 'Bandra East', 'Khar West', 'Santacruz', 'Kurla', 'Dadar'];

  readonly selectedCategory = signal<string>('all');
  readonly selectedArea = signal<string>('All areas');
  readonly query = signal<string>('');

  readonly posts = signal<FeedPost[]>(this.seedPosts());

  readonly filtered = computed(() => {
    const category = this.selectedCategory();
    const area = this.selectedArea();
    const q = this.query().toLowerCase();

    return this.posts()
      .filter((p) => {
        if (category !== 'all' && p.category !== (category as FeedCategory)) return false;
        if (area !== 'All areas' && p.area !== area) return false;
        if (!q) return true;
        const hay = `${p.title ?? ''} ${p.description} ${p.user.name} ${p.area}`.toLowerCase();
        return hay.includes(q);
      })
      .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
  });

  setCategory(key: string): void {
    this.selectedCategory.set(key);
  }

  setArea(area: string): void {
    this.selectedArea.set(area);
  }

  setQuery(q: string): void {
    this.query.set(q);
  }

  openCreatePostDialog(presetCategory?: FeedCategory): void {
    const ref = this.dialog.open(CreatePostDialogComponent, {
      width: '720px',
      maxWidth: '92vw',
      maxHeight: '92vh',
      panelClass: 'sl-create-post-dialog',
      data: {
        category: presetCategory ?? null,
        areas: this.areas.filter((x) => x !== 'All areas')
      }
    });

    ref.afterClosed().subscribe((created: FeedPost | undefined) => {
      if (!created) return;
      this.posts.set([created, ...this.posts()]);
      this.snackBar.open('Post created (dummy).', 'OK', { duration: 1800 });
    });
  }

  onLike(id: string): void {
    this.posts.set(
      this.posts().map((p) => {
        if (p.id !== id) return p;
        const liked = !p.viewerState.liked;
        return {
          ...p,
          viewerState: { ...p.viewerState, liked },
          stats: { ...p.stats, likes: p.stats.likes + (liked ? 1 : -1) }
        };
      })
    );
  }

  onSave(id: string): void {
    let nowSaved = false;
    this.posts.set(
      this.posts().map((p) => {
        if (p.id !== id) return p;
        nowSaved = !p.viewerState.saved;
        return { ...p, viewerState: { ...p.viewerState, saved: nowSaved } };
      })
    );
    this.snackBar.open(nowSaved ? 'Saved.' : 'Removed from saved.', 'OK', { duration: 1400 });
  }

  onShare(_id: string): void {
    this.snackBar.open('Share link copied (dummy).', 'OK', { duration: 1600 });
  }

  onReport(id: string): void {
    const ref = this.dialog.open(ReportPostDialogComponent, {
      width: '520px',
      maxWidth: '95vw',
      data: { postId: id }
    });
    ref.afterClosed().subscribe((ok: boolean | undefined) => {
      if (!ok) return;
      this.snackBar.open('Report submitted (dummy).', 'OK', { duration: 1600 });
    });
  }

  private seedPosts(): FeedPost[] {
    const baseUser = (name: string, verified: boolean, avatarText: string) => ({
      name,
      verified,
      avatarText
    });

    const mk = (p: Omit<FeedPost, 'viewerState' | 'stats' | 'createdAt'> & { minutesAgo: number; likes: number; comments: number }): FeedPost => ({
      id: p.id,
      category: p.category,
      title: p.title,
      description: p.description,
      area: p.area,
      createdAt: new Date(Date.now() - p.minutesAgo * 60_000),
      visibility: p.visibility,
      user: p.user,
      imageDataUrl: p.imageDataUrl ?? null,
      priority: p.priority,
      stats: { likes: p.likes, comments: p.comments },
      viewerState: { liked: false, saved: false }
    });

    return [
      mk({
        id: 'p1',
        category: 'activity',
        title: 'Pickleball partner near Bandra East?',
        description: 'Anyone up for a weekday evening session? Looking for intermediate level.',
        area: 'Bandra East',
        visibility: '3km',
        user: baseUser('Aisha', true, 'A'),
        minutesAgo: 18,
        likes: 12,
        comments: 6
      }),
      mk({
        id: 'p2',
        category: 'help',
        title: 'Plumber needed urgently',
        description: 'Kitchen sink is leaking badly. Any trusted plumber recommendation?',
        area: 'Khar West',
        visibility: '5km',
        user: baseUser('Rohan', false, 'R'),
        minutesAgo: 42,
        likes: 7,
        comments: 9
      }),
      mk({
        id: 'p3',
        category: 'recommendation',
        title: 'Best tiffin service in Bandra?',
        description: 'Looking for healthy veg tiffin options. Please share your go-to.',
        area: 'Bandra East',
        visibility: '3km',
        user: baseUser('Meera', true, 'M'),
        minutesAgo: 95,
        likes: 23,
        comments: 18
      }),
      mk({
        id: 'p4',
        category: 'alert',
        title: 'Power cut alert',
        description: 'Power outage in parts of Bandra East. Any updates on restoration?',
        area: 'Bandra East',
        visibility: '1km',
        user: baseUser('Society Admin', true, 'SA'),
        priority: 'high',
        minutesAgo: 130,
        likes: 31,
        comments: 14
      }),
      mk({
        id: 'p5',
        category: 'business',
        title: 'Cafe offer nearby',
        description: 'New menu launch! Flat 15% off on breakfast combos this week.',
        area: 'Santacruz',
        visibility: 'publicArea',
        user: baseUser('Cafe Bloom', true, 'CB'),
        minutesAgo: 180,
        likes: 44,
        comments: 11
      }),
      mk({
        id: 'p6',
        category: 'society',
        title: 'Society meeting update',
        description: 'Monthly meeting scheduled for Sunday 6 PM at clubhouse. Agenda: maintenance + security.',
        area: 'Khar West',
        visibility: 'society',
        user: baseUser('Green Meadows Admin', true, 'GM'),
        minutesAgo: 260,
        likes: 9,
        comments: 3
      }),
      mk({
        id: 'p7',
        category: 'event',
        title: 'Garage sale event',
        description: 'Selling books, kitchen items, and decor. Saturday 10 AM–2 PM. DM for location.',
        area: 'Dadar',
        visibility: '5km',
        user: baseUser('Nidhi', false, 'N'),
        minutesAgo: 410,
        likes: 18,
        comments: 7
      }),
      mk({
        id: 'p8',
        category: 'alert',
        title: 'Lost pet alert',
        description: 'Missing brown indie dog near the metro entrance. Wearing a red collar. Please call if seen.',
        area: 'Kurla',
        visibility: '3km',
        user: baseUser('Arjun', true, 'AR'),
        priority: 'medium',
        minutesAgo: 520,
        likes: 56,
        comments: 22
      }),
      mk({
        id: 'p9',
        category: 'buySell',
        title: 'Selling office chair (good condition)',
        description: 'Ergonomic chair, 1 year old. Asking ₹3,500. Pickup Bandra East.',
        area: 'Bandra East',
        visibility: '3km',
        user: baseUser('Zara', false, 'Z'),
        minutesAgo: 680,
        likes: 10,
        comments: 4
      })
    ];
  }
}
