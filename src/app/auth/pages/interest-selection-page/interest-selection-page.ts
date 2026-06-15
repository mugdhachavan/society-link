import { ChangeDetectionStrategy, Component, Input, inject } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { MatIconModule } from '@angular/material/icon';
import { INTEREST_OPTIONS, InterestOption } from '../../constants/onboarding.constants';

@Component({
  selector: 'app-interest-selection-page',
  imports: [
    ReactiveFormsModule,
    MatButtonModule,
    MatCardModule,
    MatChipsModule,
    MatIconModule
  ],
  templateUrl: './interest-selection-page.html',
  styleUrl: './interest-selection-page.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class InterestSelectionPageComponent {
  private readonly fb = inject(FormBuilder);

  @Input() embedded = false;
  @Input() form?: FormGroup;

  readonly options = INTEREST_OPTIONS;
  readonly internalForm = this.fb.nonNullable.group({
    interests: this.fb.nonNullable.control<InterestOption[]>([])
  });

  get activeForm(): FormGroup {
    return this.form ?? this.internalForm;
  }

  private get interestsControl(): FormControl<InterestOption[]> {
    return this.activeForm.get('interests') as FormControl<InterestOption[]>;
  }

  isSelected(option: InterestOption): boolean {
    const value = this.interestsControl.value ?? [];
    return value.includes(option);
  }

  toggle(option: InterestOption): void {
    const current = this.interestsControl.value ?? [];
    const next = current.includes(option)
      ? current.filter((x) => x !== option)
      : [...current, option];
    this.interestsControl.setValue(next);
  }
}
