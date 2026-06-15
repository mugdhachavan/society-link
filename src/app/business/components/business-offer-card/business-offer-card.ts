import { DatePipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { MatIconModule } from '@angular/material/icon';
import { MatTooltipModule } from '@angular/material/tooltip';
import { BusinessOffer } from '../../business.models';

@Component({
  selector: 'app-business-offer-card',
  imports: [DatePipe, MatCardModule, MatIconModule, MatChipsModule, MatTooltipModule],
  templateUrl: './business-offer-card.html',
  styleUrl: './business-offer-card.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class BusinessOfferCardComponent {
  @Input({ required: true }) offer!: BusinessOffer;
  @Input() compact = false;
}

