import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { Router } from '@angular/router';
import { PageHeaderComponent } from '../../../layout/components/page-header/page-header';
import { seedSocietyDashboard } from '../../society.mock';
import { SocietyUser } from '../../society.models';
import { SocietyMemberListComponent } from '../../components/society-member-list/society-member-list';

@Component({
  selector: 'app-society-admin-members-page',
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatSnackBarModule,
    MatFormFieldModule,
    MatInputModule,
    PageHeaderComponent,
    SocietyMemberListComponent
  ],
  templateUrl: './society-admin-members.html',
  styleUrl: './society-admin-members.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class SocietyAdminMembersPageComponent {
  private readonly snackBar = inject(MatSnackBar);
  private readonly router = inject(Router);

  readonly title = 'Members';
  readonly subtitle = 'Manage society members (frontend-only).';
  readonly icon = 'groups';

  private readonly seed = seedSocietyDashboard();
  readonly members = signal<SocietyUser[]>(this.seed.members);
  readonly query = signal('');

  readonly filteredMembers = computed(() => {
    const q = this.query().trim().toLowerCase();
    const items = this.members();
    if (!q) return items;
    return items.filter((m) => `${m.name} ${m.flat} ${m.tower ?? ''} ${m.role}`.toLowerCase().includes(q));
  });

  readonly stats = computed(() => {
    const items = this.members();
    return {
      total: items.length,
      admins: items.filter((m) => m.role === 'admin').length,
      verified: items.filter((m) => m.verified).length
    };
  });

  setQuery(v: string): void {
    this.query.set(v);
  }

  openVerification(): void {
    void this.router.navigateByUrl('/app/society/verification');
  }

  removeMember(m: SocietyUser): void {
    this.members.set(this.members().filter((x) => x.id !== m.id));
    this.snackBar.open('Member removed (mock).', 'OK', { duration: 1400 });
  }
}

