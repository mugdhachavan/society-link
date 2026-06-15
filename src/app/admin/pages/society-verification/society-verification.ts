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
import { SocietyVerificationRow } from '../../admin.models';
import { seedSocietyVerifications } from '../../admin.mock';

@Component({
  selector: 'app-society-verification',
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
  templateUrl: './society-verification.html',
  styleUrl: './society-verification.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class SocietyVerificationComponent implements AfterViewInit {
  private readonly snackBar = inject(MatSnackBar);

  readonly title = 'Society Verification';
  readonly subtitle = 'Approve/reject society verification requests (frontend-only).';
  readonly icon = 'verified_user';

  readonly rows = signal<SocietyVerificationRow[]>(seedSocietyVerifications());
  readonly search = signal('');
  readonly statusFilter = signal<string | null>(null);

  readonly displayedColumns = ['societyName', 'adminName', 'area', 'totalMembers', 'status', 'actions'];
  readonly dataSource = new MatTableDataSource<SocietyVerificationRow>(this.rows());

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
      const hay = `${row.societyName} ${row.adminName} ${row.area} ${row.totalMembers} ${row.status}`.toLowerCase();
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

  view(row: SocietyVerificationRow): void {
    this.snackBar.open(`View ${row.societyName} (mock).`, 'OK', { duration: 1400 });
  }

  approve(row: SocietyVerificationRow): void {
    this.rows.set(this.rows().map((s) => (s.id === row.id ? { ...s, status: 'Approved' } : s)));
    this.apply();
    this.snackBar.open(`Approved ${row.societyName} (mock).`, 'OK', { duration: 1500 });
  }

  reject(row: SocietyVerificationRow): void {
    this.rows.set(this.rows().map((s) => (s.id === row.id ? { ...s, status: 'Rejected' } : s)));
    this.apply();
    this.snackBar.open(`Rejected ${row.societyName} (mock).`, 'OK', { duration: 1500 });
  }
}
