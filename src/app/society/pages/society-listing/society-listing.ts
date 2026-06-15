import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatTooltipModule } from '@angular/material/tooltip';
import { DEFAULT_SOCIETY_FILTERS } from '../../society.constants';
import { seedSocieties } from '../../society.mock';
import { Society, SocietyFilters } from '../../society.models';
import { SocietyCardComponent } from '../../components/society-card/society-card';
import { SocietyJoinDialogComponent } from '../../dialogs/society-join-dialog/society-join-dialog';

@Component({
  selector: 'app-society-listing',
  imports: [
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatDialogModule,
    MatSnackBarModule,
    MatTooltipModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    SocietyCardComponent
  ],
  templateUrl: './society-listing.html',
  styleUrl: './society-listing.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class SocietyListingComponent {
  private readonly router = inject(Router);
  private readonly dialog = inject(MatDialog);
  private readonly snackBar = inject(MatSnackBar);

  readonly pageTitle = 'Join Your Society Group';
  readonly subtitle = 'Private, verified groups for announcements, polls, complaints, and updates.';

  readonly societies = signal<Society[]>(seedSocieties());

  readonly areas = computed(() => {
    const a = Array.from(new Set(this.societies().map((s) => s.area))).sort();
    return ['All areas', ...a];
  });

  readonly filters = signal<SocietyFilters>(DEFAULT_SOCIETY_FILTERS);

  readonly filtered = computed(() => {
    const f = this.filters();
    const q = (f.query ?? '').trim().toLowerCase();
    const area = f.area;
    return this.societies()
      .filter((s) => (area === 'All areas' ? true : s.area === area))
      .filter((s) => {
        if (!q) return true;
        const hay = `${s.name} ${s.area}`.toLowerCase();
        return hay.includes(q);
      })
      .sort((a, b) => (a.verification === 'Verified' ? -1 : 0) - (b.verification === 'Verified' ? -1 : 0));
  });

  setQuery(q: string): void {
    this.filters.set({ ...this.filters(), query: q });
  }

  setArea(area: string): void {
    this.filters.set({ ...this.filters(), area: area as SocietyFilters['area'] });
  }

  join(s: Society): void {
    const ref = this.dialog.open(SocietyJoinDialogComponent, {
      width: '720px',
      maxWidth: '95vw',
      maxHeight: '92vh',
      panelClass: 'sl-society-dialog',
      data: { society: s }
    });

    ref.afterClosed().subscribe((res) => {
      if (!res?.submitted) return;
      this.societies.set(this.societies().map((x) => (x.id === s.id ? { ...x, joinRequestSent: true } : x)));
      this.snackBar.open('Join request submitted (mock).', 'OK', { duration: 1600 });
    });
  }

  view(s: Society): void {
    if (s.joined) {
      void this.router.navigate(['/app/societies', s.id]);
      return;
    }
    this.snackBar.open('Join this society to view dashboard (mock).', 'OK', { duration: 1600 });
  }

  inviteCode(): void {
    this.snackBar.open('Invite code flow (mock). Use Join on a society card.', 'OK', { duration: 1700 });
  }
}

