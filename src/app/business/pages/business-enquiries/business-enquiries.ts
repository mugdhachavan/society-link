import { ChangeDetectionStrategy, Component, ViewChild, AfterViewInit, computed, inject, signal } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatTabChangeEvent, MatTabsModule } from '@angular/material/tabs';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { PageHeaderComponent } from '../../../layout/components/page-header/page-header';
import { BusinessEnquiry } from '../../business.models';

type EnquiryTab = 'New' | 'Replied' | 'Closed' | 'All';

@Component({
  selector: 'app-business-enquiries',
  imports: [
    CommonModule,
    DatePipe,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatSnackBarModule,
    MatTabsModule,
    MatTableModule,
    MatPaginatorModule,
    MatFormFieldModule,
    MatInputModule,
    PageHeaderComponent
  ],
  templateUrl: './business-enquiries.html',
  styleUrl: './business-enquiries.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class BusinessEnquiriesComponent implements AfterViewInit {
  private readonly snackBar = inject(MatSnackBar);

  readonly title = 'Enquiries';
  readonly subtitle = 'Manage customer enquiries (frontend-only).';
  readonly icon = 'support_agent';

  readonly tab = signal<EnquiryTab>('New');
  readonly query = signal('');

  readonly enquiries = signal<BusinessEnquiry[]>(this.seedEnquiries());
  readonly displayedColumns: Array<keyof BusinessEnquiry | 'actions'> = ['fromName', 'topic', 'createdAt', 'status', 'actions'];

  readonly dataSource = new MatTableDataSource<BusinessEnquiry>(this.enquiries());

  @ViewChild(MatPaginator) paginator?: MatPaginator;

  readonly counts = computed(() => {
    const all = this.enquiries();
    const by = (s: BusinessEnquiry['status']) => all.filter((e) => e.status === s).length;
    return { all: all.length, new: by('New'), replied: by('Replied'), closed: by('Closed') };
  });

  readonly filtered = computed(() => {
    const t = this.tab();
    const q = this.query().trim().toLowerCase();

    return this.enquiries()
      .filter((e) => (t === 'All' ? true : e.status === t))
      .filter((e) => (q ? `${e.fromName} ${e.topic}`.toLowerCase().includes(q) : true))
      .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
  });

  ngAfterViewInit(): void {
    if (this.paginator) this.dataSource.paginator = this.paginator;
    this.syncDataSource();
  }

  onTab(ev: MatTabChangeEvent): void {
    const next: EnquiryTab = ev.index === 1 ? 'Replied' : ev.index === 2 ? 'Closed' : ev.index === 3 ? 'All' : 'New';
    this.tab.set(next);
    this.syncDataSource(true);
  }

  setQuery(v: string): void {
    this.query.set(v);
    this.syncDataSource(true);
  }

  reply(e: BusinessEnquiry): void {
    this.enquiries.set(this.enquiries().map((x) => (x.id === e.id ? { ...x, status: 'Replied' } : x)));
    this.snackBar.open('Reply sent (mock).', 'OK', { duration: 1500 });
    this.syncDataSource();
  }

  close(e: BusinessEnquiry): void {
    this.enquiries.set(this.enquiries().map((x) => (x.id === e.id ? { ...x, status: 'Closed' } : x)));
    this.snackBar.open('Enquiry closed (mock).', 'OK', { duration: 1500 });
    this.syncDataSource();
  }

  markNew(e: BusinessEnquiry): void {
    this.enquiries.set(this.enquiries().map((x) => (x.id === e.id ? { ...x, status: 'New' } : x)));
    this.snackBar.open('Moved to New (mock).', 'OK', { duration: 1300 });
    this.syncDataSource();
  }

  private syncDataSource(resetPage = false): void {
    this.dataSource.data = this.filtered();
    if (resetPage && this.paginator) this.paginator.firstPage();
  }

  private seedEnquiries(): BusinessEnquiry[] {
    const minutesAgo = (m: number) => new Date(Date.now() - m * 60_000);
    return [
      { id: 'e1', fromName: 'Aisha', topic: 'Table booking for 6 PM?', createdAt: minutesAgo(22), status: 'New' },
      { id: 'e2', fromName: 'Rohan', topic: 'Do you have vegan options?', createdAt: minutesAgo(90), status: 'Replied' },
      { id: 'e3', fromName: 'Meera', topic: 'Birthday decoration possible?', createdAt: minutesAgo(180), status: 'New' },
      { id: 'e4', fromName: 'Arjun', topic: 'Corporate coffee catering?', createdAt: minutesAgo(340), status: 'Closed' },
      { id: 'e5', fromName: 'Zara', topic: 'Do you deliver within 3 km?', createdAt: minutesAgo(480), status: 'New' },
      { id: 'e6', fromName: 'Nikhil', topic: 'Can I pre-order for tomorrow morning?', createdAt: minutesAgo(860), status: 'Replied' }
    ];
  }
}

