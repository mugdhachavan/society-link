import { AfterViewInit, ChangeDetectionStrategy, Component, ViewChild, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatCardModule } from '@angular/material/card';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { MatMenuModule } from '@angular/material/menu';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatDialog, MatDialogModule, MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { FormsModule } from '@angular/forms';
import { PageHeaderComponent } from '../../../layout/components/page-header/page-header';
import { AdminTableComponent } from '../../components/admin-table/admin-table';
import { CategoryRow } from '../../admin.models';
import { seedCategories } from '../../admin.mock';

@Component({
  selector: 'app-category-management',
  imports: [
    CommonModule,
    PageHeaderComponent,
    AdminTableComponent,
    MatCardModule,
    MatTableModule,
    MatPaginatorModule,
    MatSortModule,
    MatMenuModule,
    MatButtonModule,
    MatIconModule,
    MatSnackBarModule,
    MatDialogModule
  ],
  templateUrl: './category-management.html',
  styleUrl: './category-management.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class CategoryManagementComponent implements AfterViewInit {
  private readonly snackBar = inject(MatSnackBar);
  private readonly dialog = inject(MatDialog);

  readonly title = 'Category Management';
  readonly subtitle = 'Manage categories for posts, business, alerts, marketplace and events (frontend-only).';
  readonly icon = 'category';

  readonly rows = signal<CategoryRow[]>(seedCategories());
  readonly search = signal('');
  readonly typeFilter = signal<string | null>(null);

  readonly displayedColumns = ['name', 'type', 'status', 'actions'];
  readonly dataSource = new MatTableDataSource<CategoryRow>(this.rows());

  @ViewChild(MatPaginator) paginator?: MatPaginator;
  @ViewChild(MatSort) sort?: MatSort;

  ngAfterViewInit(): void {
    if (this.paginator) this.dataSource.paginator = this.paginator;
    if (this.sort) this.dataSource.sort = this.sort;
    this.dataSource.filterPredicate = (row, filter) => {
      const f = JSON.parse(filter) as { q: string; type: string | null };
      const q = (f.q ?? '').trim().toLowerCase();
      const typeOk = f.type ? row.type === f.type : true;
      if (!typeOk) return false;
      if (!q) return true;
      const hay = `${row.name} ${row.type} ${row.status}`.toLowerCase();
      return hay.includes(q);
    };
    this.apply();
  }

  setSearch(v: string): void {
    this.search.set(v ?? '');
    this.apply();
  }

  setType(v: string | null): void {
    this.typeFilter.set(v);
    this.apply();
  }

  private apply(): void {
    this.dataSource.data = this.rows();
    this.dataSource.filter = JSON.stringify({ q: this.search(), type: this.typeFilter() });
    if (this.dataSource.paginator) this.dataSource.paginator.firstPage();
  }

  addCategory(): void {
    const ref = this.dialog.open(AdminCategoryDialogComponent, { maxWidth: '92vw', data: { mode: 'add' } });
    ref.afterClosed().subscribe((res) => {
      const created = res?.created as CategoryRow | undefined;
      if (!created) return;
      this.rows.set([{ ...created, id: `c-${Date.now()}` }, ...this.rows()]);
      this.apply();
      this.snackBar.open('Category added (mock).', 'OK', { duration: 1400 });
    });
  }

  edit(row: CategoryRow): void {
    const ref = this.dialog.open(AdminCategoryDialogComponent, { maxWidth: '92vw', data: { mode: 'edit', row } });
    ref.afterClosed().subscribe((res) => {
      const saved = res?.saved as CategoryRow | undefined;
      if (!saved) return;
      this.rows.set(this.rows().map((c) => (c.id === row.id ? { ...c, ...saved } : c)));
      this.apply();
      this.snackBar.open('Category updated (mock).', 'OK', { duration: 1400 });
    });
  }

  toggle(row: CategoryRow): void {
    const next = row.status === 'Active' ? 'Disabled' : 'Active';
    this.rows.set(this.rows().map((c) => (c.id === row.id ? { ...c, status: next } : c)));
    this.apply();
    this.snackBar.open(next === 'Disabled' ? 'Category disabled (mock).' : 'Category enabled (mock).', 'OK', { duration: 1400 });
  }

  delete(row: CategoryRow): void {
    this.rows.set(this.rows().filter((c) => c.id !== row.id));
    this.apply();
    this.snackBar.open('Category deleted (mock).', 'OK', { duration: 1400 });
  }
}

@Component({
  selector: 'app-admin-category-dialog',
  imports: [
    CommonModule,
    FormsModule,
    MatDialogModule,
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatIconModule
  ],
  template: `
    <div class="sl-cat">
      <div class="sl-cat__title">
        <mat-icon aria-hidden="true">category</mat-icon>
        {{ data.mode === 'add' ? 'Add category' : 'Edit category' }}
      </div>

      <div class="sl-cat__grid">
        <mat-form-field appearance="outline">
          <mat-label>Category name</mat-label>
          <input matInput [(ngModel)]="draft.name" />
        </mat-form-field>

        <mat-form-field appearance="outline">
          <mat-label>Type</mat-label>
          <mat-select [(ngModel)]="draft.type">
            <mat-option value="Post">Post</mat-option>
            <mat-option value="Business">Business</mat-option>
            <mat-option value="Alert">Alert</mat-option>
            <mat-option value="Marketplace">Marketplace</mat-option>
            <mat-option value="Event">Event</mat-option>
          </mat-select>
        </mat-form-field>

        <mat-form-field appearance="outline">
          <mat-label>Status</mat-label>
          <mat-select [(ngModel)]="draft.status">
            <mat-option value="Active">Active</mat-option>
            <mat-option value="Disabled">Disabled</mat-option>
          </mat-select>
        </mat-form-field>
      </div>

      <div class="sl-cat__actions">
        <button mat-button type="button" (click)="close()">Cancel</button>
        <button mat-flat-button color="primary" type="button" (click)="save()" [disabled]="!draft.name.trim()">Save</button>
      </div>
    </div>
  `,
  styles: [
    `
      .sl-cat {
        padding: 16px;
        width: min(640px, 92vw);
      }
      .sl-cat__title {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        font-weight: 900;
        color: rgba(0, 0, 0, 0.86);
        margin-bottom: 12px;
      }
      .sl-cat__grid {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 12px;
      }
      .sl-cat__actions {
        margin-top: 10px;
        display: flex;
        justify-content: flex-end;
        gap: 10px;
      }
      @media (max-width: 720px) {
        .sl-cat__grid {
          grid-template-columns: 1fr;
        }
      }
    `
  ],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class AdminCategoryDialogComponent {
  private readonly dialogRef = inject(MatDialogRef<AdminCategoryDialogComponent>);
  readonly data = inject<{ mode: 'add' | 'edit'; row?: CategoryRow }>(MAT_DIALOG_DATA);

  draft: CategoryRow = structuredClone(this.data.row ?? { id: '', name: '', type: 'Post', status: 'Active' });

  close(): void {
    this.dialogRef.close();
  }

  save(): void {
    const payload: CategoryRow = {
      id: this.draft.id ?? '',
      name: (this.draft.name ?? '').trim(),
      type: this.draft.type ?? 'Post',
      status: this.draft.status ?? 'Active'
    };
    if (!payload.name) return;

    if (this.data.mode === 'add') {
      this.dialogRef.close({ created: payload });
    } else {
      this.dialogRef.close({ saved: payload });
    }
  }
}
