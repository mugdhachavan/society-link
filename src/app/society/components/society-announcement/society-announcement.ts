import { DatePipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { MatIconModule } from '@angular/material/icon';
import { SocietyAnnouncement } from '../../society.models';

@Component({
  selector: 'app-society-announcement',
  imports: [DatePipe, MatCardModule, MatIconModule, MatChipsModule],
  templateUrl: './society-announcement.html',
  styleUrl: './society-announcement.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class SocietyAnnouncementComponent {
  @Input({ required: true }) ann!: SocietyAnnouncement;
}

