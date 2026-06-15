import { ChangeDetectionStrategy, Component, ViewChild, AfterViewInit, inject, signal } from '@angular/core';
import { DatePipe, DecimalPipe } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { BusinessOfferCardComponent } from '../../components/business-offer-card/business-offer-card';
import { seedBusinesses } from '../../business.mock';
import { Business, BusinessEnquiry, BusinessOwnerStats } from '../../business.models';

@Component({
  selector: 'app-business-owner-dashboard',
  imports: [
    DatePipe,
    DecimalPipe,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatProgressBarModule,
    MatSnackBarModule,
    MatTableModule,
    MatPaginatorModule,
    BusinessOfferCardComponent
  ],
  templateUrl: './business-owner-dashboard.html',
  styleUrl: './business-owner-dashboard.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class BusinessOwnerDashboardComponent implements AfterViewInit {
  private readonly snackBar = inject(MatSnackBar);

  readonly business = signal<Business>(seedBusinesses()[0]!);
  readonly stats = signal<BusinessOwnerStats>({
    profileViews: 1240,
    enquiries: 18,
    savedByUsers: 96,
    reviews: 128,
    postReach: 4820,
    offerClicks: 84,
    profileCompleteness: 78
  });

  readonly enquiries = signal<BusinessEnquiry[]>(this.seedEnquiries());
  readonly displayedColumns: Array<keyof BusinessEnquiry | 'actions'> = ['fromName', 'topic', 'createdAt', 'status', 'actions'];
  readonly dataSource = new MatTableDataSource<BusinessEnquiry>(this.enquiries());

  @ViewChild(MatPaginator) paginator?: MatPaginator;

  ngAfterViewInit(): void {
    if (this.paginator) this.dataSource.paginator = this.paginator;
  }

  reply(e: BusinessEnquiry): void {
    this.dataSource.data = this.dataSource.data.map((x) => (x.id === e.id ? { ...x, status: 'Replied' } : x));
    this.snackBar.open('Reply sent (mock).', 'OK', { duration: 1500 });
  }

  close(e: BusinessEnquiry): void {
    this.dataSource.data = this.dataSource.data.map((x) => (x.id === e.id ? { ...x, status: 'Closed' } : x));
    this.snackBar.open('Enquiry closed (mock).', 'OK', { duration: 1500 });
  }

  editProfile(): void {
    this.snackBar.open('Edit profile (mock).', 'OK', { duration: 1400 });
  }

  private seedEnquiries(): BusinessEnquiry[] {
    const minutesAgo = (m: number) => new Date(Date.now() - m * 60_000);
    return [
      { id: 'e1', fromName: 'Aisha', topic: 'Table booking for 6 PM?', createdAt: minutesAgo(22), status: 'New' },
      { id: 'e2', fromName: 'Rohan', topic: 'Do you have vegan options?', createdAt: minutesAgo(90), status: 'Replied' },
      { id: 'e3', fromName: 'Meera', topic: 'Birthday decoration possible?', createdAt: minutesAgo(180), status: 'New' },
      { id: 'e4', fromName: 'Arjun', topic: 'Corporate coffee catering?', createdAt: minutesAgo(340), status: 'Closed' }
    ];
  }
}
