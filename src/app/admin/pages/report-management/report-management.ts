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
import { ReportRow } from '../../admin.models';
import { seedReports } from '../../admin.mock';

@Component({
  selector: 'app-report-management',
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
  templateUrl: './report-management.html',
  styleUrl: './report-management.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ReportManagementComponent implements AfterViewInit {
  private readonly snackBar = inject(MatSnackBar);

  readonly title = 'Report Management';
  readonly subtitle = 'Review, resolve or dismiss reports (frontend-only).';
  readonly icon = 'summarize';

  readonly rows = signal<ReportRow[]>(seedReports());
  readonly search = signal('');
  readonly statusFilter = signal<string | null>(null);

  readonly displayedColumns = ['reportType', 'reportedBy', 'target', 'priority', 'createdAt', 'status', 'actions'];
  readonly dataSource = new MatTableDataSource<ReportRow>(this.rows());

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
      const hay = `${row.reportType} ${row.reportedBy} ${row.target} ${row.reason} ${row.priority} ${row.status}`.toLowerCase();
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

  review(row: ReportRow): void {
    this.snackBar.open(`Review report ${row.id} (mock).`, 'OK', { duration: 1400 });
  }

  resolve(row: ReportRow): void {
    this.rows.set(this.rows().map((r) => (r.id === row.id ? { ...r, status: 'Resolved' } : r)));
    this.apply();
    this.snackBar.open('Report resolved (mock).', 'OK', { duration: 1500 });
  }

  dismiss(row: ReportRow): void {
    this.rows.set(this.rows().map((r) => (r.id === row.id ? { ...r, status: 'Dismissed' } : r)));
    this.apply();
    this.snackBar.open('Report dismissed (mock).', 'OK', { duration: 1500 });
  }

  blockUser(_row: ReportRow): void {
    this.snackBar.open('User blocked (mock).', 'OK', { duration: 1500 });
  }
}
