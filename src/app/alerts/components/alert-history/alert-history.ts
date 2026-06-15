import { DatePipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatTooltipModule } from '@angular/material/tooltip';
import { AlertItem } from '../../alerts.models';

@Component({
  selector: 'app-alert-history',
  imports: [DatePipe, MatCardModule, MatIconModule, MatTooltipModule],
  templateUrl: './alert-history.html',
  styleUrl: './alert-history.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class AlertHistoryComponent {
  @Input() resolved: AlertItem[] = [];
}

