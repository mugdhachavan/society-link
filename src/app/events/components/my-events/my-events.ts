import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { EventCardComponent } from '../event-card/event-card';
import { EventItem } from '../../events.models';

@Component({
  selector: 'app-my-events',
  imports: [MatCardModule, MatIconModule, EventCardComponent],
  templateUrl: './my-events.html',
  styleUrl: './my-events.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class MyEventsComponent {
  @Input() events: EventItem[] = [];
  @Input() title = 'My joined events';
}

