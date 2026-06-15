import { DatePipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { MatIconModule } from '@angular/material/icon';
import { MatTooltipModule } from '@angular/material/tooltip';
import { SocietyComplaint } from '../../society.models';

@Component({
  selector: 'app-society-complaint-card',
  imports: [DatePipe, MatCardModule, MatIconModule, MatButtonModule, MatChipsModule, MatTooltipModule],
  templateUrl: './society-complaint-card.html',
  styleUrl: './society-complaint-card.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class SocietyComplaintCardComponent {
  @Input({ required: true }) complaint!: SocietyComplaint;
  @Input() canResolve = false;
  @Output() resolve = new EventEmitter<SocietyComplaint>();

  get statusClass(): string {
    if (this.complaint.status === 'Resolved') return 's-ok';
    if (this.complaint.status === 'In Progress') return 's-mid';
    return 's-open';
  }

  get priorityClass(): string {
    if (this.complaint.priority === 'High') return 'p-hi';
    if (this.complaint.priority === 'Medium') return 'p-med';
    return 'p-low';
  }

  onResolve(): void {
    if (!this.canResolve || this.complaint.status === 'Resolved') return;
    this.resolve.emit(this.complaint);
  }
}

