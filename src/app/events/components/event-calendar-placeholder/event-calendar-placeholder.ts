import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatTooltipModule } from '@angular/material/tooltip';
import { EventItem } from '../../events.models';

@Component({
  selector: 'app-event-calendar-placeholder',
  imports: [MatCardModule, MatIconModule, MatTooltipModule],
  templateUrl: './event-calendar-placeholder.html',
  styleUrl: './event-calendar-placeholder.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class EventCalendarPlaceholderComponent {
  @Input() highlighted: EventItem[] = [];
}

