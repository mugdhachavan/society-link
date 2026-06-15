import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';

@Component({
  selector: 'app-admin-table',
  imports: [CommonModule, MatCardModule, MatFormFieldModule, MatInputModule, MatIconModule, MatButtonModule, MatSelectModule],
  templateUrl: './admin-table.html',
  styleUrl: './admin-table.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class AdminTableComponent {
  @Input() title = '';
  @Input() subtitle = '';

  @Input() searchPlaceholder = 'Search';
  @Input() searchValue = '';
  @Output() searchValueChange = new EventEmitter<string>();

  @Input() filterLabel = '';
  @Input() filterValue: string | null = null;
  @Input() filterOptions: { label: string; value: string | null }[] = [];
  @Output() filterValueChange = new EventEmitter<string | null>();

  @Input() actionsLabel = '';
  @Output() primaryAction = new EventEmitter<void>();
}

