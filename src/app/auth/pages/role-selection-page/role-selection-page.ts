import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { ROLE_OPTIONS } from '../../constants/onboarding.constants';

type RoleKey = (typeof ROLE_OPTIONS)[number]['key'];

@Component({
  selector: 'app-role-selection-page',
  imports: [MatButtonModule, MatCardModule, MatIconModule, MatSnackBarModule],
  templateUrl: './role-selection-page.html',
  styleUrl: './role-selection-page.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class RoleSelectionPageComponent {
  private readonly router = inject(Router);
  private readonly snackBar = inject(MatSnackBar);

  readonly roles = ROLE_OPTIONS;
  selectedRole: RoleKey | null = null;

  selectRole(key: RoleKey): void {
    this.selectedRole = key;
  }

  continue(): void {
    if (!this.selectedRole) return;
    this.snackBar.open('Role saved (dummy). Verify OTP next.', 'OK', { duration: 1600 });
    void this.router.navigateByUrl('/otp');
  }
}

