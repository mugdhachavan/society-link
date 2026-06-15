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
import { PageHeaderComponent } from '../../../layout/components/page-header/page-header';
import { AdminTableComponent } from '../../components/admin-table/admin-table';
import { BlockedUserRow } from '../../admin.models';
import { seedBlockedUsers } from '../../admin.mock';

@Component({
  selector: 'app-blocked-users',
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
  templateUrl: './blocked-users.html',
  styleUrl: './blocked-users.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class BlockedUsersComponent implements AfterViewInit {
  private readonly snackBar = inject(MatSnackBar);

  readonly title = 'Blocked Users';
  readonly subtitle = 'Review and unblock users (frontend-only).';
  readonly icon = 'block';

  readonly rows = signal<BlockedUserRow[]>(seedBlockedUsers());
  readonly search = signal('');
  readonly statusFilter = signal<string | null>('Blocked');

  readonly displayedColumns = ['name', 'email', 'reason', 'blockedAt', 'blockedBy', 'status', 'actions'];
  readonly dataSource = new MatTableDataSource<BlockedUserRow>(this.rows());

  @ViewChild(MatPaginator) paginator?: MatPaginator;
  @ViewChild(MatSort) sort?: MatSort;

  ngAfterViewInit(): void {
    if (this.paginator) this.dataSource.paginator = this.paginator;
    if (this.sort) this.dataSource.sort = this.sort;
    this.dataSource.filterPredicate = (row, filter) => {
      const f = JSON.parse(filter) as { q: string; status: string | null };
      const q = (f.q ?? '').trim().toLowerCase();
      const statusOk = f.status ? row.status === f.status : true;
      if (!statusOk) return false;
      if (!q) return true;
      const hay = `${row.name} ${row.email} ${row.reason} ${row.blockedBy} ${row.status}`.toLowerCase();
      return hay.includes(q);
    };
    this.apply();
  }

  setSearch(v: string): void {
    this.search.set(v ?? '');
    this.apply();
  }

  setStatus(v: string | null): void {
    this.statusFilter.set(v);
    this.apply();
  }

  private apply(): void {
    this.dataSource.data = this.rows();
    this.dataSource.filter = JSON.stringify({ q: this.search(), status: this.statusFilter() });
    if (this.dataSource.paginator) this.dataSource.paginator.firstPage();
  }

  view(row: BlockedUserRow): void {
    this.snackBar.open(`View ${row.name} (mock).`, 'OK', { duration: 1400 });
  }

  unblock(row: BlockedUserRow): void {
    this.rows.set(this.rows().map((u) => (u.id === row.id ? { ...u, status: 'Unblocked' } : u)));
    this.apply();
    this.snackBar.open(`Unblocked ${row.name} (mock).`, 'OK', { duration: 1500 });
  }
}
