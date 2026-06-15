import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatTabChangeEvent, MatTabsModule } from '@angular/material/tabs';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { PageHeaderComponent } from '../../../layout/components/page-header/page-header';
import { seedBusinesses } from '../../business.mock';
import { BusinessReview } from '../../business.models';
import { BusinessReviewCardComponent } from '../../components/business-review-card/business-review-card';

type ReviewsTab = 'All' | 'Verified' | 'Low';
type RatingBucket = 1 | 2 | 3 | 4 | 5;

@Component({
  selector: 'app-business-reviews',
  imports: [
    CommonModule,
    MatCardModule,
    MatTabsModule,
    MatButtonModule,
    MatIconModule,
    MatSnackBarModule,
    MatFormFieldModule,
    MatSelectModule,
    PageHeaderComponent,
    BusinessReviewCardComponent
  ],
  templateUrl: './business-reviews.html',
  styleUrl: './business-reviews.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class BusinessReviewsComponent {
  private readonly snackBar = inject(MatSnackBar);

  readonly title = 'Reviews';
  readonly subtitle = 'Customer feedback and ratings (frontend-only).';
  readonly icon = 'star_rate';

  readonly tab = signal<ReviewsTab>('All');
  readonly sort = signal<'Newest' | 'Oldest' | 'Highest' | 'Lowest'>('Newest');

  readonly reviews = signal<BusinessReview[]>(this.seedReviews());

  readonly avgRating = computed(() => {
    const items = this.reviews();
    if (items.length === 0) return 0;
    return items.reduce((a, b) => a + b.rating, 0) / items.length;
  });

  readonly breakdown = computed(() => {
    const items = this.reviews();
    const bucket = (n: RatingBucket) => items.filter((r) => Math.floor(r.rating) === n).length;
    const counts: Record<RatingBucket, number> = {
      1: bucket(1),
      2: bucket(2),
      3: bucket(3),
      4: bucket(4),
      5: bucket(5)
    };
    return { counts, total: items.length };
  });

  readonly filtered = computed(() => {
    const t = this.tab();
    const s = this.sort();
    const items = this.reviews()
      .filter((r) => (t === 'Verified' ? r.verified : true))
      .filter((r) => (t === 'Low' ? r.rating <= 3.5 : true));

    const sorted = [...items];
    if (s === 'Newest') sorted.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
    if (s === 'Oldest') sorted.sort((a, b) => a.createdAt.getTime() - b.createdAt.getTime());
    if (s === 'Highest') sorted.sort((a, b) => b.rating - a.rating);
    if (s === 'Lowest') sorted.sort((a, b) => a.rating - b.rating);
    return sorted;
  });

  onTab(ev: MatTabChangeEvent): void {
    const next: ReviewsTab = ev.index === 1 ? 'Verified' : ev.index === 2 ? 'Low' : 'All';
    this.tab.set(next);
  }

  requestReviewLink(): void {
    this.snackBar.open('Review link copied (mock).', 'OK', { duration: 1400 });
  }

  private seedReviews(now = new Date()): BusinessReview[] {
    const b = seedBusinesses(now)[0];
    return b?.reviews ?? [];
  }

  readonly ratingBuckets: readonly RatingBucket[] = [5, 4, 3, 2, 1];

  countFor(n: RatingBucket): number {
    return this.breakdown().counts[n];
  }

  pct(n: RatingBucket): number {
    const total = this.breakdown().total || 1;
    return Math.round((this.countFor(n) / total) * 100);
  }
}
