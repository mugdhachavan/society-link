import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-interest-skill',
  imports: [CommonModule, MatCardModule, MatChipsModule, MatIconModule, MatFormFieldModule, MatInputModule, MatButtonModule],
  templateUrl: './interest-skill.html',
  styleUrl: './interest-skill.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class InterestSkillComponent {
  @Input({ required: true }) title = '';
  @Input({ required: true }) icon = 'label';
  @Input({ required: true }) items: string[] = [];
  @Input() placeholder = 'Add item';

  @Output() add = new EventEmitter<string>();
  @Output() remove = new EventEmitter<string>();

  draft = '';

  addDraft(): void {
    const v = (this.draft ?? '').trim();
    if (!v) return;
    this.add.emit(v);
    this.draft = '';
  }
}

