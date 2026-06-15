import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MARKETPLACE_CATEGORIES } from '../../marketplace.constants';
import { ContactPreference, ItemCondition, ItemStatus, MarketplaceCategory, MarketplaceItem } from '../../marketplace.models';

export interface AddItemDialogData {
  currentUserName: string;
  locations: string[];
}

export interface AddItemDialogResult {
  created?: MarketplaceItem;
}

const CONDITIONS: ItemCondition[] = ['New', 'Like New', 'Good', 'Used', 'Needs Repair'];
const STATUSES: ItemStatus[] = ['Available', 'Reserved', 'Sold', 'Donated'];
const CONTACT_PREFS: ContactPreference[] = ['Chat only', 'Show mobile after accepted', 'Email', 'No direct contact'];

@Component({
  selector: 'app-add-item-dialog',
  imports: [MatDialogModule, MatFormFieldModule, MatInputModule, MatSelectModule, MatButtonModule, MatIconModule, ReactiveFormsModule],
  templateUrl: './add-item-dialog.html',
  styleUrl: './add-item-dialog.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class AddItemDialogComponent {
  private readonly fb = inject(FormBuilder);
  private readonly dialogRef = inject(MatDialogRef<AddItemDialogComponent, AddItemDialogResult>);
  protected readonly data = inject<AddItemDialogData>(MAT_DIALOG_DATA);

  protected readonly categories = MARKETPLACE_CATEGORIES;
  protected readonly conditions = CONDITIONS;
  protected readonly statuses = STATUSES;
  protected readonly contactPrefs = CONTACT_PREFS;

  readonly form = this.fb.group({
    name: ['', [Validators.required, Validators.maxLength(70)]],
    category: [null as MarketplaceCategory | null, [Validators.required]],
    price: [0, [Validators.required, Validators.min(0), Validators.max(999999)]],
    condition: [null as ItemCondition | null, [Validators.required]],
    location: [null as string | null, [Validators.required]],
    description: ['', [Validators.required, Validators.minLength(10), Validators.maxLength(320)]],
    images: [''],
    status: ['Available' as ItemStatus, [Validators.required]],
    contactPreference: ['Chat only' as ContactPreference, [Validators.required]]
  });

  close(): void {
    this.dialogRef.close({});
  }

  onImagesSelected(files: FileList | null): void {
    if (!files || files.length === 0) return;
    const names = Array.from(files).map((f) => f.name);
    this.form.patchValue({ images: names.join(', ') });
  }

  submit(): void {
    this.form.markAllAsTouched();
    if (this.form.invalid) return;

    const v = this.form.value;
    const price = Number(v.price ?? 0);
    const created: MarketplaceItem = {
      id: crypto.randomUUID(),
      name: (v.name ?? '').trim(),
      category: v.category as MarketplaceCategory,
      price,
      condition: v.condition as ItemCondition,
      location: v.location as string,
      description: (v.description ?? '').trim(),
      images: price === 0 ? [placeholderImg()] : [placeholderImg()],
      status: v.status as ItemStatus,
      contactPreference: v.contactPreference as ContactPreference,
      seller: { name: this.data.currentUserName, verified: true },
      createdAt: new Date(),
      saved: false
    };

    this.dialogRef.close({ created });
  }
}

function placeholderImg(): string {
  return 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1200&q=60';
}

