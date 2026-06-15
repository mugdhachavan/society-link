import { DatePipe, PercentPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatTooltipModule } from '@angular/material/tooltip';
import { SocietyPoll } from '../../society.models';

@Component({
  selector: 'app-society-poll',
  imports: [DatePipe, PercentPipe, MatCardModule, MatIconModule, MatButtonModule, MatProgressBarModule, MatTooltipModule],
  templateUrl: './society-poll.html',
  styleUrl: './society-poll.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class SocietyPollComponent {
  @Input({ required: true }) poll!: SocietyPoll;
  @Input() canCreate = false;
  @Output() vote = new EventEmitter<{ pollId: string; optionId: string }>();

  totalVotes(): number {
    return this.poll.options.reduce((s, o) => s + o.votes, 0);
  }

  pct(v: number): number {
    const total = this.totalVotes();
    return total === 0 ? 0 : v / total;
  }

  voteFor(optionId: string): void {
    if (this.poll.viewerVotedOptionId) return;
    this.vote.emit({ pollId: this.poll.id, optionId });
  }

  isExpired(): boolean {
    return new Date().getTime() > this.poll.expiresAt.getTime();
  }
}

