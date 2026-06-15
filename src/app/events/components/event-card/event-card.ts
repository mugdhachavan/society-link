import { DatePipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatTooltipModule } from '@angular/material/tooltip';
import { CATEGORY_ICON } from '../../events.constants';
import { EventItem } from '../../events.models';

@Component({
  selector: 'app-event-card',
  imports: [DatePipe, MatCardModule, MatIconModule, MatButtonModule, MatTooltipModule],
  templateUrl: './event-card.html',
  styleUrl: './event-card.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class EventCardComponent {
  @Input({ required: true }) event!: EventItem;
  @Output() join = new EventEmitter<EventItem>();
  @Output() interested = new EventEmitter<EventItem>();
  @Output() share = new EventEmitter<EventItem>();

  get icon(): string {
    return this.event.icon ?? CATEGORY_ICON[this.event.category] ?? 'event';
  }

  get isFull(): boolean {
    return this.event.joinedCount >= this.event.maxParticipants;
  }

  get joinLabel(): string {
    if (this.event.joinedByMe) return 'Joined';
    if (this.isFull) return 'Full';
    return 'Join';
  }

  onJoin(): void {
    if (this.event.joinedByMe || this.isFull) return;
    this.join.emit(this.event);
  }

  onInterested(): void {
    this.interested.emit(this.event);
  }

  onShare(): void {
    this.share.emit(this.event);
  }
}
