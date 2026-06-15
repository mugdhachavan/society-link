import { ChangeDetectionStrategy, Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-account-settings',
  imports: [CommonModule, MatCardModule, MatButtonModule, MatIconModule],
  templateUrl: './account-settings.html',
  styleUrl: './account-settings.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class AccountSettingsComponent {
  @Output() changePassword = new EventEmitter<void>();
  @Output() openNotifications = new EventEmitter<void>();
  @Output() blockedUsers = new EventEmitter<void>();
  @Output() deleteAccount = new EventEmitter<void>();
  @Output() logout = new EventEmitter<void>();
}

