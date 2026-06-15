import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { BUSINESS_CATEGORIES } from '../../business.constants';
import { seedBusinesses } from '../../business.mock';
import { Business, BusinessCategory } from '../../business.models';

@Component({
  selector: 'app-business-profile-form',
  imports: [
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatChipsModule,
    MatButtonModule,
    MatIconModule,
    MatSnackBarModule,
    ReactiveFormsModule
  ],
  templateUrl: './business-profile-form.html',
  styleUrl: './business-profile-form.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class BusinessProfileFormComponent {
  private readonly fb = inject(FormBuilder);
  private readonly snackBar = inject(MatSnackBar);

  protected readonly categories = BUSINESS_CATEGORIES;

  readonly business = signal<Business>(seedBusinesses()[0]!);
  readonly photos = signal<string[]>(this.business().photos.slice(0, 2));
  readonly verificationDocs = signal<string[]>([]);

  readonly form = this.fb.group({
    name: [this.business().name, [Validators.required, Validators.maxLength(80)]],
    category: [this.business().category as BusinessCategory, [Validators.required]],
    description: ['A friendly neighbourhood business focused on quality service.', [Validators.required, Validators.maxLength(260)]],
    address: [this.business().address, [Validators.required, Validators.maxLength(120)]],
    openingHours: [this.business().hours.todayLabel, [Validators.required, Validators.maxLength(80)]],
    phone: [this.business().phone, [Validators.required, Validators.maxLength(20)]],
    email: [this.business().email, [Validators.required, Validators.email]],
    services: [this.business().services.join(', ')],
    visibilityNote: ['Visible to nearby residents based on distance settings (mock).']
  });

  addService(input: HTMLInputElement): void {
    const raw = (input.value ?? '').trim();
    if (!raw) return;
    const current = this.parseServices();
    if (!current.includes(raw)) current.push(raw);
    this.form.patchValue({ services: current.join(', ') });
    input.value = '';
  }

  removeService(service: string): void {
    const next = this.parseServices().filter((s) => s !== service);
    this.form.patchValue({ services: next.join(', ') });
  }

  services(): string[] {
    return this.parseServices();
  }

  onPhotosSelected(files: FileList | null): void {
    if (!files || files.length === 0) return;
    const names = Array.from(files).map((f) => f.name);
    this.photos.set([...this.photos(), ...names].slice(0, 8));
    this.snackBar.open('Photos selected (mock).', 'OK', { duration: 1400 });
  }

  onDocsSelected(files: FileList | null): void {
    if (!files || files.length === 0) return;
    const names = Array.from(files).map((f) => f.name);
    this.verificationDocs.set([...this.verificationDocs(), ...names].slice(0, 6));
    this.snackBar.open('Verification docs selected (mock).', 'OK', { duration: 1400 });
  }

  save(): void {
    this.form.markAllAsTouched();
    if (this.form.invalid) return;
    this.snackBar.open('Profile saved (mock).', 'OK', { duration: 1600 });
  }

  private parseServices(): string[] {
    const v = (this.form.value.services ?? '').toString();
    return v
      .split(',')
      .map((x) => x.trim())
      .filter(Boolean);
  }
}
