import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { PageHeaderComponent } from '../../components/page-header/page-header';

@Component({
  selector: 'app-app-page',
  imports: [MatCardModule, PageHeaderComponent],
  templateUrl: './app-page.html',
  styleUrl: './app-page.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class AppPageComponent {
  private readonly route = inject(ActivatedRoute);

  get title(): string {
    return (this.route.snapshot.data['title'] as string) ?? 'Page';
  }

  get subtitle(): string {
    return (this.route.snapshot.data['subtitle'] as string) ?? '';
  }

  get icon(): string {
    return (this.route.snapshot.data['icon'] as string) ?? 'space_dashboard';
  }
}

