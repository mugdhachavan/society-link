import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { MatTooltipModule } from '@angular/material/tooltip';
import { FeedPost } from '../../models/feed.models';

@Component({
  selector: 'app-post-card',
  imports: [MatButtonModule, MatCardModule, MatIconModule, MatMenuModule, MatTooltipModule],
  templateUrl: './post-card.html',
  styleUrl: './post-card.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class PostCardComponent {
  @Input({ required: true }) post!: FeedPost;

  @Output() like = new EventEmitter<string>();
  @Output() save = new EventEmitter<string>();
  @Output() share = new EventEmitter<string>();
  @Output() report = new EventEmitter<string>();

  timeAgo(d: Date): string {
    const diffMs = Date.now() - d.getTime();
    const min = Math.max(1, Math.round(diffMs / 60000));
    if (min < 60) return `${min}m ago`;
    const hours = Math.round(min / 60);
    if (hours < 24) return `${hours}h ago`;
    const days = Math.round(hours / 24);
    return `${days}d ago`;
  }

  categoryLabel(): string {
    switch (this.post.category) {
      case 'activity':
        return 'Activity';
      case 'help':
        return 'Help Needed';
      case 'recommendation':
        return 'Recommendation';
      case 'alert':
        return 'Alert';
      case 'business':
        return 'Business';
      case 'event':
        return 'Event';
      case 'buySell':
        return 'Buy/Sell';
      case 'society':
        return 'Society';
      case 'general':
      default:
        return 'General';
    }
  }
}
