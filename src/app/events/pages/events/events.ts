import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatTabsModule } from '@angular/material/tabs';
import { EventCalendarPlaceholderComponent } from '../../components/event-calendar-placeholder/event-calendar-placeholder';
import { EventCardComponent } from '../../components/event-card/event-card';
import { EventFilterComponent } from '../../components/event-filter/event-filter';
import { MyEventsComponent } from '../../components/my-events/my-events';
import { DEFAULT_EVENT_FILTERS } from '../../events.constants';
import { seedEvents } from '../../events.mock';
import { EventFilters, EventItem } from '../../events.models';
import { CreateEventDialogComponent } from '../../dialogs/create-event-dialog/create-event-dialog';

@Component({
  selector: 'app-events',
  imports: [
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatDialogModule,
    MatSnackBarModule,
    MatTabsModule,
    EventFilterComponent,
    EventCalendarPlaceholderComponent,
    EventCardComponent,
    MyEventsComponent
  ],
  templateUrl: './events.html',
  styleUrl: './events.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class EventsComponent {
  private readonly dialog = inject(MatDialog);
  private readonly snackBar = inject(MatSnackBar);

  readonly pageTitle = 'Events';
  readonly subtitle = 'Create and join local events from neighbours, societies, and businesses.';
  readonly currentUserName = 'You';

  readonly filters = signal<EventFilters>(DEFAULT_EVENT_FILTERS);
  readonly events = signal<EventItem[]>(seedEvents());

  readonly filtered = computed(() => {
    const f = this.filters();
    const dateKey = f.date ? dayKey(f.date) : null;
    return this.events()
      .filter((e) => (f.category === 'Any' ? true : e.category === f.category))
      .filter((e) => (dateKey ? dayKey(new Date(e.dateISO)) === dateKey : true))
      .sort((a, b) => new Date(a.dateISO).getTime() - new Date(b.dateISO).getTime());
  });

  readonly myJoined = computed(() => this.events().filter((e) => e.joinedByMe).sort(sortSoonest));
  readonly popular = computed(() => this.filtered().slice().sort((a, b) => b.joinedCount - a.joinedCount).slice(0, 4));
  readonly upcoming = computed(() => this.filtered().slice(0, 6));

  setFilters(v: EventFilters): void {
    this.filters.set(v);
  }

  openCreateEvent(): void {
    const ref = this.dialog.open(CreateEventDialogComponent, {
      width: '760px',
      maxWidth: '95vw',
      maxHeight: '92vh',
      panelClass: 'sl-events-dialog',
      data: { currentUserName: this.currentUserName }
    });
    ref.afterClosed().subscribe((res) => {
      const created = res?.created;
      if (!created) return;
      this.events.set([created, ...this.events()]);
      this.snackBar.open('Event created (mock).', 'OK', { duration: 1600 });
    });
  }

  onJoin(e: EventItem): void {
    this.events.set(
      this.events().map((x) => {
        if (x.id !== e.id) return x;
        if (x.joinedByMe) return x;
        const joinedCount = Math.min(x.maxParticipants, x.joinedCount + 1);
        return { ...x, joinedByMe: true, joinedCount };
      })
    );
    this.snackBar.open('Joined event (mock).', 'OK', { duration: 1400 });
  }

  onInterested(e: EventItem): void {
    let now = false;
    this.events.set(
      this.events().map((x) => {
        if (x.id !== e.id) return x;
        now = !x.interestedByMe;
        return { ...x, interestedByMe: now };
      })
    );
    this.snackBar.open(now ? 'Marked interested.' : 'Interest removed.', 'OK', { duration: 1200 });
  }

  onShare(e: EventItem): void {
    this.snackBar.open(`Share link copied (mock): ${e.title}`, 'OK', { duration: 1600 });
  }
}

function dayKey(d: Date): string {
  const x = new Date(d);
  x.setHours(0, 0, 0, 0);
  return x.toISOString();
}

function sortSoonest(a: EventItem, b: EventItem): number {
  return new Date(a.dateISO).getTime() - new Date(b.dateISO).getTime();
}

