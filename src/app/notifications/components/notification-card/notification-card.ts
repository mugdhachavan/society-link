import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatChipsModule } from '@angular/material/chips';
import { MatIconModule } from '@angular/material/icon';
import { MatTooltipModule } from '@angular/material/tooltip';
import { AppNotification } from '../../notifications.models';

@Component({
  selector: 'app-notification-card',
  imports: [CommonModule, MatCardModule, MatButtonModule, MatChipsModule, MatIconModule, MatTooltipModule],
  templateUrl: './notification-card.html',
  styleUrl: './notification-card.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class NotificationCardComponent {
  @Input({ required: true }) notification!: AppNotification;

  @Output() markRead = new EventEmitter<string>();
  @Output() action = new EventEmitter<string>();
}

