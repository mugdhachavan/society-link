import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import { DatePipe } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { MatIconModule } from '@angular/material/icon';
import { MatTooltipModule } from '@angular/material/tooltip';
import { ACTIVITY_TYPE_ICON } from '../../activity-matching.constants';
import { ActivityRequest } from '../../activity-matching.models';

@Component({
  selector: 'app-activity-card',
  imports: [DatePipe, MatCardModule, MatIconModule, MatChipsModule, MatButtonModule, MatTooltipModule],
  templateUrl: './activity-card.html',
  styleUrl: './activity-card.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ActivityCardComponent {
  @Input({ required: true }) activity!: ActivityRequest;
  @Input() dense = false;
  @Output() join = new EventEmitter<ActivityRequest>();

  get icon(): string {
    return ACTIVITY_TYPE_ICON[this.activity.activityType] ?? 'sports';
  }

  get isFull(): boolean {
    return this.activity.status === 'Full' || this.activity.joinedParticipants >= this.activity.requiredParticipants;
  }

  get joinLabel(): string {
    if (this.activity.status === 'Completed') return 'Completed';
    if (this.isFull) return 'Full';
    if (this.activity.requestSent) return 'Request Sent';
    if (this.activity.joinedByMe) return 'Joined';
    if (this.activity.createdByMe) return 'Your Request';
    return "I'm Available";
  }

  get joinDisabled(): boolean {
    return (
      this.activity.status === 'Completed' ||
      this.isFull ||
      this.activity.requestSent === true ||
      this.activity.joinedByMe === true ||
      this.activity.createdByMe === true
    );
  }

  onJoin(): void {
    if (this.joinDisabled) return;
    this.join.emit(this.activity);
  }

  trackChip(_: number, value: string): string {
    return value;
  }
}
