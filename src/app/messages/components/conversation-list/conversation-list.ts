import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatBadgeModule } from '@angular/material/badge';
import { MatTooltipModule } from '@angular/material/tooltip';
import { ChatConversation } from '../../messages.models';

@Component({
  selector: 'app-conversation-list',
  imports: [CommonModule, MatCardModule, MatIconModule, MatBadgeModule, MatTooltipModule],
  templateUrl: './conversation-list.html',
  styleUrl: './conversation-list.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ConversationListComponent {
  @Input({ required: true }) conversations: ChatConversation[] = [];
  @Input() selectedId: string | null = null;

  @Output() selectConversation = new EventEmitter<string>();

  trackById = (_: number, c: ChatConversation) => c.id;

  previewText(c: ChatConversation): string {
    const last = c.messages[c.messages.length - 1];
    return last?.text ?? 'No messages yet';
  }

  lastMessageAt(c: ChatConversation): Date | null {
    const last = c.messages[c.messages.length - 1];
    return last?.createdAt ?? null;
  }
}

