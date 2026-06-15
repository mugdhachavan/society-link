import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { Router } from '@angular/router';
import { PageHeaderComponent } from '../../../layout/components/page-header/page-header';
import { seedUserProfile } from '../../profile.mock';
import { UserProfile } from '../../profile.models';
import { TrustScoreCardComponent } from '../../components/trust-score-card/trust-score-card';
import { BadgeCardComponent } from '../../components/badge-card/badge-card';
import { PrivacySettingsComponent } from '../../components/privacy-settings/privacy-settings';
import { InterestSkillComponent } from '../../components/interest-skill/interest-skill';
import { AccountSettingsComponent } from '../../components/account-settings/account-settings';
import { EditProfileDialogComponent } from '../../dialogs/edit-profile-dialog/edit-profile-dialog';

@Component({
  selector: 'app-profile',
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatDialogModule,
    MatSnackBarModule,
    PageHeaderComponent,
    TrustScoreCardComponent,
    BadgeCardComponent,
    PrivacySettingsComponent,
    InterestSkillComponent,
    AccountSettingsComponent
  ],
  templateUrl: './profile.html',
  styleUrl: './profile.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ProfileComponent {
  private readonly dialog = inject(MatDialog);
  private readonly snackBar = inject(MatSnackBar);
  private readonly router = inject(Router);

  readonly title = 'Profile';
  readonly subtitle = 'Manage your profile, privacy, trust score and settings (frontend-only).';
  readonly icon = 'person';

  readonly profile = signal<UserProfile>(seedUserProfile());

  editProfile(): void {
    const ref = this.dialog.open(EditProfileDialogComponent, {
      maxWidth: '95vw',
      maxHeight: '92vh',
      data: { profile: this.profile() }
    });
    ref.afterClosed().subscribe((res) => {
      const saved = res?.saved as UserProfile | undefined;
      if (!saved) return;
      this.profile.set(saved);
      this.snackBar.open('Profile updated (mock).', 'OK', { duration: 1500 });
    });
  }

  setPrivacy(next: UserProfile['privacy']): void {
    this.profile.set({ ...this.profile(), privacy: next });
    this.snackBar.open('Privacy settings updated (mock).', 'OK', { duration: 1200 });
  }

  addInterest(v: string): void {
    const p = this.profile();
    if (p.interests.some((x) => x.toLowerCase() === v.toLowerCase())) return;
    this.profile.set({ ...p, interests: [...p.interests, v] });
  }

  removeInterest(v: string): void {
    const p = this.profile();
    this.profile.set({ ...p, interests: p.interests.filter((x) => x !== v) });
  }

  addSkill(v: string): void {
    const p = this.profile();
    if (p.skills.some((x) => x.toLowerCase() === v.toLowerCase())) return;
    this.profile.set({ ...p, skills: [...p.skills, v] });
  }

  removeSkill(v: string): void {
    const p = this.profile();
    this.profile.set({ ...p, skills: p.skills.filter((x) => x !== v) });
  }

  changePassword(): void {
    this.snackBar.open('Change password (mock).', 'OK', { duration: 1500 });
  }

  openNotifications(): void {
    void this.router.navigateByUrl('/app/notifications');
  }

  blockedUsers(): void {
    this.snackBar.open('Blocked users (mock).', 'OK', { duration: 1500 });
  }

  deleteAccount(): void {
    this.snackBar.open('Delete account placeholder (mock).', 'OK', { duration: 1600 });
  }

  logout(): void {
    this.snackBar.open('Logged out (mock).', 'OK', { duration: 1400 });
  }
}

