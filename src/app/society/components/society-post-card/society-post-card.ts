import { DatePipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { MatTooltipModule } from '@angular/material/tooltip';
import { SocietyPost } from '../../society.models';

@Component({
  selector: 'app-society-post-card',
  imports: [DatePipe, MatCardModule, MatIconModule, MatChipsModule, MatButtonModule, MatMenuModule, MatTooltipModule],
  templateUrl: './society-post-card.html',
  styleUrl: './society-post-card.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class SocietyPostCardComponent {
  @Input({ required: true }) post!: SocietyPost;
  @Input() canModerate = false;
  @Output() report = new EventEmitter<SocietyPost>();
  @Output() remove = new EventEmitter<SocietyPost>();

  onReport(): void {
    this.report.emit(this.post);
  }

  onRemove(): void {
    this.remove.emit(this.post);
  }
}

