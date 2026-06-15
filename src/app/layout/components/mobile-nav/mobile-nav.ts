import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTooltipModule } from '@angular/material/tooltip';
import { AppRole, NavItem, navForRole } from '../../constants/navigation.constants';

@Component({
  selector: 'app-mobile-nav',
  imports: [RouterLink, RouterLinkActive, MatButtonModule, MatIconModule, MatTooltipModule],
  templateUrl: './mobile-nav.html',
  styleUrl: './mobile-nav.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class MobileNavComponent {
  @Input() role: AppRole = 'resident';

  get items(): NavItem[] {
    const list = navForRole(this.role);
    const preferredIds = this.role === 'resident'
      ? ['feed', 'soc', 'messages', 'events', 'profile']
      : list.slice(0, 5).map((x) => x.id);

    const preferred = list.filter((x) => preferredIds.includes(x.id));
    return preferred.slice(0, 5);
  }
}

