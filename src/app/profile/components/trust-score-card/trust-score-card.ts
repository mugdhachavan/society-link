import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { TrustScoreBreakdown } from '../../profile.models';

@Component({
  selector: 'app-trust-score-card',
  imports: [CommonModule, MatCardModule, MatIconModule, MatProgressBarModule],
  templateUrl: './trust-score-card.html',
  styleUrl: './trust-score-card.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class TrustScoreCardComponent {
  @Input({ required: true }) score = 0;
  @Input() label = 'Trusted';
  @Input({ required: true }) breakdown!: TrustScoreBreakdown;

  pct(): number {
    return Math.max(0, Math.min(100, this.score));
  }
}

