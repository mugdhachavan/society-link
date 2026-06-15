import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { MatBadgeModule } from '@angular/material/badge';
import { MatButtonModule } from '@angular/material/button';
import { MatChipsModule } from '@angular/material/chips';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatMenuModule } from '@angular/material/menu';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatTooltipModule } from '@angular/material/tooltip';

@Component({
  selector: 'app-header',
  imports: [
    RouterLink,
    ReactiveFormsModule,
    MatBadgeModule,
    MatButtonModule,
    MatChipsModule,
    MatFormFieldModule,
    MatIconModule,
    MatInputModule,
    MatMenuModule,
    MatToolbarModule,
    MatTooltipModule
  ],
  templateUrl: './header.html',
  styleUrl: './header.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class HeaderComponent {
  @Input() compact = false;
  @Input() locationLabel = 'HSR Layout';
  @Input() notificationsCount = 3;
  @Input() messagesCount = 5;

  @Output() menuToggle = new EventEmitter<void>();
  @Output() searchSubmit = new EventEmitter<string>();
  @Output() logout = new EventEmitter<void>();
  @Output() switchRole = new EventEmitter<void>();

  readonly search = new FormControl<string>('', { nonNullable: true });

  submitSearch(): void {
    this.searchSubmit.emit(this.search.value.trim());
  }
}

