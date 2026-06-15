import { DatePipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatTooltipModule } from '@angular/material/tooltip';
import { BusinessReview } from '../../business.models';

@Component({
  selector: 'app-business-review-card',
  imports: [DatePipe, MatCardModule, MatIconModule, MatTooltipModule],
  templateUrl: './business-review-card.html',
  styleUrl: './business-review-card.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class BusinessReviewCardComponent {
  @Input({ required: true }) review!: BusinessReview;

  stars(): number[] {
    return [1, 2, 3, 4, 5];
  }

  icon(i: number): string {
    const r = this.review.rating;
    if (r >= i) return 'star';
    if (r >= i - 0.5) return 'star_half';
    return 'star_outline';
  }
}

