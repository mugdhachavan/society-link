import { DatePipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { MatTooltipModule } from '@angular/material/tooltip';
import { CATEGORY_ICON } from '../../alerts.constants';
import { AlertItem } from '../../alerts.models';

@Component({
  selector: 'app-alert-card',
  imports: [DatePipe, MatCardModule, MatIconModule, MatChipsModule, MatButtonModule, MatMenuModule, MatTooltipModule],
  templateUrl: './alert-card.html',
  styleUrl: './alert-card.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class AlertCardComponent {
  @Input({ required: true }) alert!: AlertItem;
  @Output() resolve = new EventEmitter<AlertItem>();
  @Output() report = new EventEmitter<AlertItem>();

  get icon(): string {
    return CATEGORY_ICON[this.alert.category] ?? 'warning';
  }

  get severityClass(): string {
    if (this.alert.severity === 'Emergency') return 'sev-em';
    if (this.alert.severity === 'High') return 'sev-hi';
    if (this.alert.severity === 'Medium') return 'sev-med';
    return 'sev-low';
  }

  get statusClass(): string {
    return this.alert.status === 'Resolved' ? 'st-res' : 'st-act';
  }

  onResolve(): void {
    if (this.alert.status === 'Resolved') return;
    this.resolve.emit(this.alert);
  }

  onReport(): void {
    this.report.emit(this.alert);
  }
}

