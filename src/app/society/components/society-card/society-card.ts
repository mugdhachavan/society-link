import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { MatIconModule } from '@angular/material/icon';
import { MatTooltipModule } from '@angular/material/tooltip';
import { Society } from '../../society.models';

@Component({
  selector: 'app-society-card',
  imports: [MatCardModule, MatIconModule, MatButtonModule, MatChipsModule, MatTooltipModule],
  templateUrl: './society-card.html',
  styleUrl: './society-card.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class SocietyCardComponent {
  @Input({ required: true }) society!: Society;
  @Output() join = new EventEmitter<Society>();
  @Output() view = new EventEmitter<Society>();

  get verificationIcon(): string {
    if (this.society.verification === 'Verified') return 'verified';
    if (this.society.verification === 'Pending') return 'hourglass_top';
    return 'shield_question';
  }

  get verificationClass(): string {
    if (this.society.verification === 'Verified') return 'v-ok';
    if (this.society.verification === 'Pending') return 'v-pend';
    return 'v-no';
  }

  get joinLabel(): string {
    if (this.society.joined) return 'Joined';
    if (this.society.joinRequestSent) return 'Request Sent';
    return 'Join';
  }

  get joinDisabled(): boolean {
    return this.society.joined === true || this.society.joinRequestSent === true;
  }

  onJoin(): void {
    if (this.joinDisabled) return;
    this.join.emit(this.society);
  }

  onView(): void {
    this.view.emit(this.society);
  }
}

