import { DatePipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { MatIconModule } from '@angular/material/icon';
import { MatTooltipModule } from '@angular/material/tooltip';
import { CATEGORY_ICON } from '../../local-help.constants';
import { HelpCategory, RecommendationPost } from '../../local-help.models';

@Component({
  selector: 'app-recommendation-card',
  imports: [DatePipe, MatCardModule, MatIconModule, MatChipsModule, MatButtonModule, MatTooltipModule],
  templateUrl: './recommendation-card.html',
  styleUrl: './recommendation-card.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class RecommendationCardComponent {
  @Input({ required: true }) post!: RecommendationPost;
  @Output() reply = new EventEmitter<RecommendationPost>();
  @Output() save = new EventEmitter<RecommendationPost>();
  @Output() upvote = new EventEmitter<RecommendationPost>();

  get icon(): string {
    const c = this.post.category as HelpCategory | undefined;
    return c ? (CATEGORY_ICON[c] ?? 'recommend') : 'recommend';
  }

  onReply(): void {
    this.reply.emit(this.post);
  }

  onSave(): void {
    this.save.emit(this.post);
  }

  onUpvote(): void {
    this.upvote.emit(this.post);
  }
}

