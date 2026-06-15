import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-admin-stat-card',
  imports: [CommonModule, MatCardModule, MatIconModule],
  templateUrl: './admin-stat-card.html',
  styleUrl: './admin-stat-card.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class AdminStatCardComponent {
  @Input({ required: true }) label = '';
  @Input({ required: true }) value: string | number = '';
  @Input() icon = 'insights';
  @Input() hint = '';
  @Input() tone: 'neutral' | 'good' | 'warn' | 'bad' = 'neutral';
}

