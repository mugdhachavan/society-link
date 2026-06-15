import { AfterViewInit, ChangeDetectionStrategy, Component, ViewChild, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatCardModule } from '@angular/material/card';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { MatMenuModule } from '@angular/material/menu';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { inject } from '@angular/core';
import { PageHeaderComponent } from '../../../layout/components/page-header/page-header';
import { AdminTableComponent } from '../../components/admin-table/admin-table';
import { AdminUserRow } from '../../admin.models';
import { seedUsers } from '../../admin.mock';

@Component({
  selector: 'app-user-management',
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
    MatSnackBarModule
  ],
  templateUrl: './user-management.html',
  styleUrl: './user-management.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class UserManagementComponent implements AfterViewInit {
  private readonly snackBar = inject(MatSnackBar);

  readonly title = 'User Management';
  readonly subtitle = 'Search, filter and manage users (frontend-only).';
  readonly icon = 'manage_accounts';

  readonly rows = signal<AdminUserRow[]>(seedUsers());
  readonly search = signal('');
  readonly roleFilter = signal<string | null>(null);

  readonly displayedColumns = ['name', 'email', 'role', 'area', 'verified', 'joinDate', 'status', 'actions'];
  readonly dataSource = new MatTableDataSource<AdminUserRow>(this.rows());

  @ViewChild(MatPaginator) paginator?: MatPaginator;
  @ViewChild(MatSort) sort?: MatSort;

  ngAfterViewInit(): void {
    if (this.paginator) this.dataSource.paginator = this.paginator;
    if (this.sort) this.dataSource.sort = this.sort;
    this.dataSource.filterPredicate = (row, filter) => {
      const f = JSON.parse(filter) as { q: string; role: string | null };
      const q = (f.q ?? '').trim().toLowerCase();
      const roleOk = f.role ? row.role === f.role : true;
      if (!roleOk) return false;
      if (!q) return true;
      const hay = `${row.name} ${row.email} ${row.role} ${row.area} ${row.status} ${row.verified ? 'verified' : 'unverified'}`.toLowerCase();
      return hay.includes(q);
    };
    this.applyFilters();
  }

  setSearch(v: string): void {
    this.search.set(v ?? '');
    this.applyFilters();
  }

  setRole(v: string | null): void {
    this.roleFilter.set(v);
    this.applyFilters();
  }

  private applyFilters(): void {
    const payload = { q: this.search(), role: this.roleFilter() };
    this.dataSource.data = this.rows();
    this.dataSource.filter = JSON.stringify(payload);
    if (this.dataSource.paginator) this.dataSource.paginator.firstPage();
  }

  view(row: AdminUserRow): void {
    this.snackBar.open(`View ${row.name} (mock).`, 'OK', { duration: 1400 });
  }

  toggleBlock(row: AdminUserRow): void {
    const next = row.status === 'Blocked' ? 'Active' : 'Blocked';
    this.rows.set(this.rows().map((u) => (u.id === row.id ? { ...u, status: next } : u)));
    this.dataSource.data = this.rows();
    this.applyFilters();
    this.snackBar.open(next === 'Blocked' ? `Blocked ${row.name} (mock).` : `Unblocked ${row.name} (mock).`, 'OK', { duration: 1500 });
  }

  delete(row: AdminUserRow): void {
    this.rows.set(this.rows().filter((u) => u.id !== row.id));
    this.dataSource.data = this.rows();
    this.applyFilters();
    this.snackBar.open(`Deleted ${row.name} (mock).`, 'OK', { duration: 1500 });
  }
}
