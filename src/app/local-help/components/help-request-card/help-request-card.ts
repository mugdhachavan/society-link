import { DatePipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import { MatBadgeModule } from '@angular/material/badge';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { MatTooltipModule } from '@angular/material/tooltip';
import { CATEGORY_ICON, URGENCY_ICON } from '../../local-help.constants';
import { HelpRequest } from '../../local-help.models';

@Component({
  selector: 'app-help-request-card',
  imports: [
    DatePipe,
    MatCardModule,
    MatIconModule,
    MatChipsModule,
    MatButtonModule,
    MatMenuModule,
    MatBadgeModule,
    MatTooltipModule
  ],
  templateUrl: './help-request-card.html',
  styleUrl: './help-request-card.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class HelpRequestCardComponent {
  @Input({ required: true }) req!: HelpRequest;
  @Output() reply = new EventEmitter<HelpRequest>();
  @Output() save = new EventEmitter<HelpRequest>();
  @Output() markSolved = new EventEmitter<HelpRequest>();
  @Output() report = new EventEmitter<HelpRequest>();

  get categoryIcon(): string {
    return CATEGORY_ICON[this.req.category] ?? 'help';
  }

  get urgencyIcon(): string {
    return URGENCY_ICON[this.req.urgency] ?? 'priority_high';
  }

  get emergency(): boolean {
    return this.req.urgency === 'Emergency';
  }

  onReply(): void {
    this.reply.emit(this.req);
  }

  onSave(): void {
    this.save.emit(this.req);
  }

  onMarkSolved(): void {
    this.markSolved.emit(this.req);
  }

  onReport(): void {
    this.report.emit(this.req);
  }
}

