import { ChangeDetectionStrategy, Component, Input, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';

@Component({
  selector: 'app-profile-setup-page',
  imports: [
    ReactiveFormsModule,
    MatButtonModule,
    MatCardModule,
    MatFormFieldModule,
    MatIconModule,
    MatInputModule
  ],
  templateUrl: './profile-setup-page.html',
  styleUrl: './profile-setup-page.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ProfileSetupPageComponent {
  private readonly fb = inject(FormBuilder);

  @Input() embedded = false;
  @Input() form?: FormGroup;

  readonly internalForm = this.fb.group({
    fullName: this.fb.nonNullable.control('', [Validators.required]),
    area: this.fb.nonNullable.control('', [Validators.required]),
    societyName: this.fb.nonNullable.control(''),
    flatNumber: this.fb.nonNullable.control(''),
    skills: this.fb.nonNullable.control(''),
    bio: this.fb.nonNullable.control(''),
    photoDataUrl: this.fb.control<string | null>(null)
  });

  get activeForm(): FormGroup {
    return this.form ?? this.internalForm;
  }

  get photoDataUrl(): string | null {
    return (this.activeForm.get('photoDataUrl')?.value as string | null) ?? null;
  }

  onFileSelected(file: File | null): void {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      this.activeForm.patchValue({ photoDataUrl: String(reader.result ?? '') });
    };
    reader.readAsDataURL(file);
  }
}
