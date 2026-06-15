import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatSlideToggleChange, MatSlideToggleModule } from '@angular/material/slide-toggle';
import { NotificationPreferenceKey, NotificationPreferences } from '../../notifications.models';

@Component({
  selector: 'app-notification-settings',
  imports: [CommonModule, MatCardModule, MatSlideToggleModule],
  templateUrl: './notification-settings.html',
  styleUrl: './notification-settings.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class NotificationSettingsComponent {
  @Input({ required: true }) prefs!: NotificationPreferences;

  @Output() prefsChange = new EventEmitter<{ key: NotificationPreferenceKey; value: boolean }>();

  onToggle(key: NotificationPreferenceKey, ev: MatSlideToggleChange): void {
    this.prefsChange.emit({ key, value: ev.checked });
  }
}

