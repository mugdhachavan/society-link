import { AsyncPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { BreakpointObserver, Breakpoints } from '@angular/cdk/layout';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatStepperModule } from '@angular/material/stepper';
import { map, shareReplay } from 'rxjs';
import { InterestSelectionPageComponent } from '../interest-selection-page/interest-selection-page';
import { JoinSocietyOptionPageComponent } from '../join-society-option-page/join-society-option-page';
import { ProfileSetupPageComponent } from '../profile-setup-page/profile-setup-page';

@Component({
  selector: 'app-onboarding-stepper-page',
  imports: [
    AsyncPipe,
    ReactiveFormsModule,
    MatButtonModule,
    MatCardModule,
    MatIconModule,
    MatSlideToggleModule,
    MatSnackBarModule,
    MatStepperModule,
    ProfileSetupPageComponent,
    InterestSelectionPageComponent,
    JoinSocietyOptionPageComponent
  ],
  templateUrl: './onboarding-stepper-page.html',
  styleUrl: './onboarding-stepper-page.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class OnboardingStepperPageComponent {
  private readonly fb = inject(FormBuilder);
  private readonly router = inject(Router);
  private readonly snackBar = inject(MatSnackBar);
  private readonly breakpoints = inject(BreakpointObserver);

  readonly isSmall$ = this.breakpoints
    .observe([Breakpoints.Handset, Breakpoints.TabletPortrait])
    .pipe(
      map((r) => r.matches),
      shareReplay({ bufferSize: 1, refCount: true })
    );

  readonly profileForm = this.fb.nonNullable.group({
    fullName: ['', [Validators.required]],
    area: ['', [Validators.required]],
    societyName: [''],
    flatNumber: [''],
    skills: [''],
    bio: [''],
    photoDataUrl: [null as string | null]
  });

  readonly locationForm = this.fb.nonNullable.group({
    locationAllowed: [false, [Validators.requiredTrue]]
  });

  readonly interestsForm = this.fb.nonNullable.group({
    interests: [[] as string[]]
  });

  readonly societyForm = this.fb.nonNullable.group({
    mode: ['skip' as 'invite' | 'search' | 'skip'],
    societyName: [''],
    inviteCode: [''],
    flatNumber: ['']
  });

  readonly privacyForm = this.fb.nonNullable.group({
    hideExactAddress: [true],
    showOnlyAreaName: [true],
    allowVerifiedOnly: [true],
    noPhoneExposure: [true],
    womenOnlyVisibility: [false]
  });

  allowLocation(): void {
    this.locationForm.controls.locationAllowed.setValue(true);
    this.snackBar.open('Location permission granted (dummy).', 'OK', {
      duration: 1600
    });
  }

  finish(): void {
    this.snackBar.open('Onboarding complete (dummy).', 'OK', { duration: 1800 });
    void this.router.navigateByUrl('/home');
  }
}

