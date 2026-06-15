import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatSlideToggleChange, MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatSelectModule } from '@angular/material/select';
import { MatFormFieldModule } from '@angular/material/form-field';
import { ProfilePrivacySettings } from '../../profile.models';

@Component({
  selector: 'app-privacy-settings',
  imports: [CommonModule, MatCardModule, MatSlideToggleModule, MatSelectModule, MatFormFieldModule],
  templateUrl: './privacy-settings.html',
  styleUrl: './privacy-settings.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class PrivacySettingsComponent {
  @Input({ required: true }) value!: ProfilePrivacySettings;
  @Output() valueChange = new EventEmitter<ProfilePrivacySettings>();

  toggle<K extends keyof ProfilePrivacySettings>(key: K, ev: MatSlideToggleChange): void {
    this.valueChange.emit({ ...this.value, [key]: ev.checked });
  }

  setAllowMessagesFrom(v: ProfilePrivacySettings['allowMessagesFrom']): void {
    this.valueChange.emit({ ...this.value, allowMessagesFrom: v });
  }
}

