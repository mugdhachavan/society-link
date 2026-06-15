import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import { MatChipsModule } from '@angular/material/chips';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-category-chip',
  imports: [MatChipsModule, MatIconModule],
  templateUrl: './category-chip.html',
  styleUrl: './category-chip.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class CategoryChipComponent {
  @Input() label = '';
  @Input() icon = '';
  @Input() selected = false;
  @Input() value = '';

  @Output() toggled = new EventEmitter<string>();

  toggle(): void {
    this.toggled.emit(this.value);
  }
}

