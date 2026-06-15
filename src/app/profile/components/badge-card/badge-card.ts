import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-badge-card',
  imports: [CommonModule, MatCardModule, MatChipsModule, MatIconModule],
  templateUrl: './badge-card.html',
  styleUrl: './badge-card.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class BadgeCardComponent {
  @Input({ required: true }) badges: string[] = [];
}

