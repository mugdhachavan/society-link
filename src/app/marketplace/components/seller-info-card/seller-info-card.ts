import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatTooltipModule } from '@angular/material/tooltip';
import { SellerInfo } from '../../marketplace.models';

@Component({
  selector: 'app-seller-info-card',
  imports: [MatCardModule, MatIconModule, MatTooltipModule],
  templateUrl: './seller-info-card.html',
  styleUrl: './seller-info-card.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class SellerInfoCardComponent {
  @Input({ required: true }) seller!: SellerInfo;
  @Input() location = '';
}

