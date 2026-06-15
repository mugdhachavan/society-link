import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import { ReactiveFormsModule, FormControl } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatChipsModule } from '@angular/material/chips';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatTooltipModule } from '@angular/material/tooltip';
import { CategoryOption } from '../../models/feed.models';
import { CategoryChipComponent } from '../category-chip/category-chip';

@Component({
  selector: 'app-feed-filter-bar',
  imports: [
    ReactiveFormsModule,
    MatButtonModule,
    MatChipsModule,
    MatFormFieldModule,
    MatIconModule,
    MatInputModule,
    MatSelectModule,
    MatTooltipModule,
    CategoryChipComponent
  ],
  templateUrl: './feed-filter-bar.html',
  styleUrl: './feed-filter-bar.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class FeedFilterBarComponent {
  @Input() categories: CategoryOption[] = [];
  @Input() selectedCategory: string = 'all';
  @Input() areas: string[] = [];
  @Input() selectedArea: string = 'All areas';

  @Output() categoryChange = new EventEmitter<string>();
  @Output() areaChange = new EventEmitter<string>();
  @Output() searchChange = new EventEmitter<string>();

  readonly search = new FormControl<string>('', { nonNullable: true });

  onChipToggle(key: string): void {
    this.categoryChange.emit(key);
  }

  onAreaChanged(v: string): void {
    this.areaChange.emit(v);
  }

  emitSearch(): void {
    this.searchChange.emit(this.search.value.trim());
  }

  clearSearch(): void {
    this.search.setValue('');
    this.emitSearch();
  }
}

