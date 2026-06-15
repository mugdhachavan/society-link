import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatTooltipModule } from '@angular/material/tooltip';
import { ActivityCardComponent } from '../../components/activity-card/activity-card';
import { ActivityFilterComponent } from '../../components/activity-filter/activity-filter';
import { DEFAULT_FILTERS } from '../../activity-matching.constants';
import { ActivityFilters, ActivityRequest, ActivityStatus, TimeFilter } from '../../activity-matching.models';
import { CreateActivityDialogComponent } from '../../dialogs/create-activity-dialog/create-activity-dialog';
import { ParticipantRequestDialogComponent } from '../../dialogs/participant-request-dialog/participant-request-dialog';

@Component({
  selector: 'app-activity-matching',
  imports: [
    MatButtonModule,
    MatCardModule,
    MatDialogModule,
    MatIconModule,
    MatSnackBarModule,
    MatTooltipModule,
    ActivityFilterComponent,
    ActivityCardComponent
  ],
  templateUrl: './activity-matching.html',
  styleUrl: './activity-matching.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ActivityMatchingComponent {
  private readonly dialog = inject(MatDialog);
  private readonly snackBar = inject(MatSnackBar);

  readonly pageTitle = 'Find Nearby Activity Partners';
  readonly subtitle = 'Join or create local activity requests around your area.';
  readonly currentUserName = 'You';

  readonly filters = signal<ActivityFilters>(DEFAULT_FILTERS);
  readonly activities = signal<ActivityRequest[]>(this.seedActivities());

  readonly myRequests = computed(() => this.activities().filter((a) => a.createdByMe).sort(byDateSoonest));
  readonly joinedActivities = computed(() => this.activities().filter((a) => a.joinedByMe).sort(byDateSoonest));

  readonly nearbyFiltered = computed(() => {
    const f = this.filters();
    return this.activities()
      .filter((a) => !a.createdByMe && !a.joinedByMe)
      .filter((a) => matchesFilters(a, f))
      .sort(byDateSoonest);
  });

  setFilters(value: ActivityFilters): void {
    this.filters.set(value);
  }

  openCreateActivity(): void {
    const ref = this.dialog.open(CreateActivityDialogComponent, {
      width: '760px',
      maxWidth: '95vw',
      maxHeight: '92vh',
      panelClass: 'sl-activity-dialog',
      data: { currentUserName: this.currentUserName }
    });

    ref.afterClosed().subscribe((res) => {
      const created = res?.created;
      if (!created) return;
      this.activities.set([created, ...this.activities()]);
      this.snackBar.open('Activity request created (mock).', 'OK', { duration: 1800 });
    });
  }

  onJoin(activity: ActivityRequest): void {
    const latest = this.activities().find((x) => x.id === activity.id);
    if (!latest) return;
    if (getEffectiveStatus(latest) !== 'Open') return;

    const ref = this.dialog.open(ParticipantRequestDialogComponent, {
      width: '520px',
      maxWidth: '95vw',
      panelClass: 'sl-activity-dialog',
      data: { activity: latest }
    });

    ref.afterClosed().subscribe((res) => {
      if (!res?.sent) return;
      this.activities.set(
        this.activities().map((a) => {
          if (a.id !== latest.id) return a;
          const joinedParticipants = Math.min(a.requiredParticipants, a.joinedParticipants + 1);
          const status = joinedParticipants >= a.requiredParticipants ? 'Full' : a.status;
          return { ...a, requestSent: true, joinedParticipants, status };
        })
      );
      this.snackBar.open('Request sent (mock).', 'OK', { duration: 1600 });
    });
  }

  private seedActivities(): ActivityRequest[] {
    const today = new Date();
    const addDays = (d: number) => new Date(today.getTime() + d * 24 * 60 * 60 * 1000);

    const mk = (p: Omit<ActivityRequest, 'id'>): ActivityRequest => ({
      ...p,
      id: crypto.randomUUID()
    });

    return [
      mk({
        activityName: 'Pickleball @ Nearby Court',
        activityType: 'Pickleball',
        dateISO: addDays(0).toISOString(),
        timeFrom: '18:00',
        timeTo: '19:00',
        location: 'Nearby Court',
        distanceLabel: '1 km',
        requiredParticipants: 1,
        joinedParticipants: 0,
        skillLevel: 'Intermediate',
        visibilityRange: '3 km',
        status: 'Open',
        createdBy: { name: 'Aisha', verified: true },
        description: 'Bring your paddle if you have one.'
      }),
      mk({
        activityName: 'Badminton Doubles (Clubhouse)',
        activityType: 'Badminton',
        dateISO: addDays(1).toISOString(),
        timeFrom: '07:15',
        timeTo: '08:15',
        location: 'Society Clubhouse Court',
        distanceLabel: 'Society only',
        requiredParticipants: 2,
        joinedParticipants: 1,
        skillLevel: 'Beginner',
        visibilityRange: 'Society only',
        status: 'Open',
        createdBy: { name: 'Rohan', verified: false }
      }),
      mk({
        activityName: 'Evening Run (Easy pace)',
        activityType: 'Running',
        dateISO: addDays(0).toISOString(),
        timeFrom: '19:30',
        timeTo: '20:15',
        location: 'Main Gate',
        distanceLabel: '3 km',
        requiredParticipants: 3,
        joinedParticipants: 3,
        skillLevel: 'Any',
        visibilityRange: '5 km',
        status: 'Full',
        createdBy: { name: 'Meera', verified: true }
      }),
      mk({
        activityName: 'Yoga Flow (Beginner-friendly)',
        activityType: 'Yoga',
        dateISO: addDays(2).toISOString(),
        timeFrom: '06:30',
        timeTo: '07:10',
        location: 'Garden Deck',
        distanceLabel: '1 km',
        requiredParticipants: 5,
        joinedParticipants: 2,
        skillLevel: 'Beginner',
        genderPreference: 'No preference',
        visibilityRange: '3 km',
        status: 'Open',
        createdBy: { name: 'Nidhi', verified: false }
      }),
      mk({
        activityName: 'Study Group (DSA practice)',
        activityType: 'Study Group',
        dateISO: addDays(1).toISOString(),
        timeFrom: '20:00',
        timeTo: '21:30',
        location: 'Library Room 2',
        distanceLabel: 'Society only',
        requiredParticipants: 4,
        joinedParticipants: 1,
        skillLevel: 'Intermediate',
        visibilityRange: 'Society only',
        status: 'Open',
        createdBy: { name: 'Zara', verified: true }
      }),
      mk({
        activityName: 'Gym Buddy (Strength training)',
        activityType: 'Gym',
        dateISO: addDays(0).toISOString(),
        timeFrom: '17:00',
        timeTo: '18:00',
        location: 'Community Gym',
        distanceLabel: '1 km',
        requiredParticipants: 1,
        joinedParticipants: 0,
        skillLevel: 'Advanced',
        visibilityRange: '1 km',
        status: 'Open',
        createdBy: { name: this.currentUserName, verified: true },
        createdByMe: true
      }),
      mk({
        activityName: 'Sunday Football (5v5)',
        activityType: 'Football',
        dateISO: addDays(3).toISOString(),
        timeFrom: '08:00',
        timeTo: '09:30',
        location: 'Turf Ground',
        distanceLabel: '5 km',
        requiredParticipants: 10,
        joinedParticipants: 7,
        skillLevel: 'Any',
        visibilityRange: '5 km',
        status: 'Open',
        createdBy: { name: this.currentUserName, verified: true },
        joinedByMe: true
      }),
      mk({
        activityName: 'Morning Walk (Casual)',
        activityType: 'Walking',
        dateISO: addDays(-1).toISOString(),
        timeFrom: '06:15',
        timeTo: '06:45',
        location: 'Garden Entrance',
        distanceLabel: '1 km',
        requiredParticipants: 6,
        joinedParticipants: 4,
        skillLevel: 'Any',
        visibilityRange: '3 km',
        status: 'Completed',
        createdBy: { name: 'Society Admin', verified: true }
      })
    ].map((a) => ({
      ...a,
      status: getEffectiveStatus(a)
    }));
  }
}

function byDateSoonest(a: ActivityRequest, b: ActivityRequest): number {
  return new Date(a.dateISO).getTime() - new Date(b.dateISO).getTime();
}

function getEffectiveStatus(a: ActivityRequest): ActivityStatus {
  if (a.status === 'Completed') return 'Completed';
  if (a.joinedParticipants >= a.requiredParticipants) return 'Full';
  return a.status;
}

function matchesFilters(a: ActivityRequest, f: ActivityFilters): boolean {
  if (f.activityType !== 'Any' && a.activityType !== f.activityType) return false;
  if (f.skillLevel !== 'Any' && a.skillLevel !== f.skillLevel) return false;
  if (f.distance !== 'Any' && a.distanceLabel !== f.distance) return false;

  if (f.genderPreference !== 'Any') {
    const pref = a.genderPreference ?? 'No preference';
    if (pref !== f.genderPreference) return false;
  }

  const status = getEffectiveStatus(a);
  if (f.status !== 'Any' && status !== f.status) return false;

  if (f.time !== 'Any' && !matchesTimeFilter(a.timeFrom, f.time)) return false;
  return true;
}

function matchesTimeFilter(timeFrom: string, f: Exclude<TimeFilter, 'Any'>): boolean {
  const hour = Number(timeFrom.split(':')[0] ?? 0);
  if (Number.isNaN(hour)) return true;
  if (f === 'Morning') return hour >= 5 && hour < 12;
  if (f === 'Afternoon') return hour >= 12 && hour < 17;
  return hour >= 17 && hour < 22;
}
