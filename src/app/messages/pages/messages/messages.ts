import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { PageHeaderComponent } from '../../../layout/components/page-header/page-header';
import { seedConversations } from '../../messages.mock';
import { ChatConversation, ChatMessage } from '../../messages.models';
import { ConversationListComponent } from '../../components/conversation-list/conversation-list';
import { ChatWindowComponent } from '../../components/chat-window/chat-window';

@Component({
  selector: 'app-messages',
  imports: [
    CommonModule,
    MatCardModule,
    MatIconModule,
    MatSnackBarModule,
    PageHeaderComponent,
    ConversationListComponent,
    ChatWindowComponent
  ],
  templateUrl: './messages.html',
  styleUrl: './messages.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class MessagesComponent {
  private readonly snackBar = inject(MatSnackBar);

  readonly title = 'Messages';
  readonly subtitle = 'Personal, activity, business, marketplace and society chats (frontend-only).';
  readonly icon = 'chat';

  readonly conversations = signal<ChatConversation[]>(seedConversations());
  readonly selectedId = signal<string | null>(null);

  readonly selected = computed(() => {
    const id = this.selectedId();
    if (!id) return null;
    return this.conversations().find((c) => c.id === id) ?? null;
  });

  readonly isChatOpen = computed(() => !!this.selectedId());

  openConversation(id: string): void {
    this.selectedId.set(id);
    this.conversations.set(
      this.conversations().map((c) => (c.id === id ? { ...c, unreadCount: 0 } : c))
    );
  }

  closeConversation(): void {
    this.selectedId.set(null);
  }

  sendMessage(text: string): void {
    const c = this.selected();
    if (!c) return;
    const msg: ChatMessage = {
      id: `m-${Date.now()}`,
      sender: 'me',
      text,
      createdAt: new Date()
    };
    this.conversations.set(
      this.conversations().map((x) => (x.id === c.id ? { ...x, messages: [...x.messages, msg] } : x))
    );
  }

  blockSelected(): void {
    const c = this.selected();
    this.snackBar.open(c ? `Blocked ${c.title} (mock).` : 'Blocked (mock).', 'OK', { duration: 1600 });
  }

  reportSelected(): void {
    const c = this.selected();
    this.snackBar.open(c ? `Report submitted for ${c.title} (mock).` : 'Report submitted (mock).', 'OK', {
      duration: 1700
    });
  }
}

