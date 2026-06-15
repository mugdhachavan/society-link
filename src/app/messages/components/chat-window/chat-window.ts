import {
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  EventEmitter,
  Input,
  OnChanges,
  Output,
  ViewChild,
  SimpleChanges
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { ChatConversation } from '../../messages.models';
import { ChatHeaderComponent } from '../chat-header/chat-header';
import { MessageBubbleComponent } from '../message-bubble/message-bubble';
import { MessageInputComponent } from '../message-input/message-input';

@Component({
  selector: 'app-chat-window',
  imports: [CommonModule, MatCardModule, ChatHeaderComponent, MessageBubbleComponent, MessageInputComponent],
  templateUrl: './chat-window.html',
  styleUrl: './chat-window.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ChatWindowComponent implements AfterViewInit, OnChanges {
  @Input() conversation: ChatConversation | null = null;

  @Output() back = new EventEmitter<void>();
  @Output() send = new EventEmitter<string>();
  @Output() block = new EventEmitter<void>();
  @Output() report = new EventEmitter<void>();

  @ViewChild('scrollEl') private readonly scrollEl?: ElementRef<HTMLElement>;

  private hasView = false;

  ngAfterViewInit(): void {
    this.hasView = true;
    queueMicrotask(() => this.scrollToBottom());
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (!this.hasView) return;
    if (!changes['conversation']) return;
    queueMicrotask(() => this.scrollToBottom());
  }

  statusTextFor(c: ChatConversation): string {
    if (c.online) return 'Online';
    if (!c.lastSeenAt) return 'Offline';
    return `Last seen ${formatLastSeen(c.lastSeenAt)}`;
  }

  private scrollToBottom(): void {
    const el = this.scrollEl?.nativeElement;
    if (!el) return;
    el.scrollTop = el.scrollHeight;
  }
}

function formatLastSeen(d: Date): string {
  const diffMs = Date.now() - d.getTime();
  const diffMin = Math.max(1, Math.round(diffMs / 60_000));
  if (diffMin < 60) return `${diffMin}m ago`;
  const diffH = Math.round(diffMin / 60);
  return `${diffH}h ago`;
}
