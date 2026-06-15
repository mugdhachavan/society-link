import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { MatTooltipModule } from '@angular/material/tooltip';
import { ChatType } from '../../messages.models';

@Component({
  selector: 'app-chat-header',
  imports: [CommonModule, MatButtonModule, MatIconModule, MatMenuModule, MatTooltipModule],
  templateUrl: './chat-header.html',
  styleUrl: './chat-header.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ChatHeaderComponent {
  @Input({ required: true }) title = '';
  @Input({ required: true }) type!: ChatType;
  @Input() statusText = '';

  @Output() back = new EventEmitter<void>();
  @Output() block = new EventEmitter<void>();
  @Output() report = new EventEmitter<void>();
}

