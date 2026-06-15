import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';

type Tone = 'green' | 'blue' | 'purple' | 'amber' | 'slate';

type SuggestionItem = {
  primary: string;
  icon: string;
  tone: Tone;
  badge?: string;
  meta?: string;
};

type SuggestionCard = {
  title: string;
  icon: string;
  items: SuggestionItem[];
};

@Component({
  selector: 'app-right-suggestion-panel',
  imports: [MatCardModule, MatIconModule],
  templateUrl: './right-suggestion-panel.html',
  styleUrl: './right-suggestion-panel.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class RightSuggestionPanelComponent {
  readonly cards: SuggestionCard[] = [
    {
      title: 'Nearby businesses',
      icon: 'storefront',
      items: [
        {
          primary: 'FreshMart Groceries',
          icon: 'shopping_cart',
          tone: 'green',
          badge: 'Open',
          meta: '0.8 km'
        },
        {
          primary: 'QuickFix Plumber',
          icon: 'build',
          tone: 'blue',
          badge: 'Trusted',
          meta: '1.1 km'
        },
        {
          primary: 'FitZone Gym',
          icon: 'fitness_center',
          tone: 'purple',
          badge: 'Offer',
          meta: '20% off'
        }
      ]
    },
    {
      title: 'Upcoming events',
      icon: 'event',
      items: [
        {
          primary: 'Society yoga',
          icon: 'self_improvement',
          tone: 'green',
          badge: 'Tomorrow',
          meta: '7:00 AM'
        },
        {
          primary: 'Kids craft meetup',
          icon: 'palette',
          tone: 'amber',
          badge: 'Sat',
          meta: 'Clubhouse'
        }
      ]
    },
    {
      title: 'Active alerts',
      icon: 'warning',
      items: [
        {
          primary: 'Water timing update',
          icon: 'water_drop',
          tone: 'blue',
          badge: 'Today',
          meta: '6:00–8:00 PM'
        },
        {
          primary: 'Security notice',
          icon: 'shield',
          tone: 'purple',
          badge: 'Verified',
          meta: 'admins only'
        }
      ]
    },
    {
      title: 'Suggested societies',
      icon: 'apartment',
      items: [
        {
          primary: 'Green Meadows',
          icon: 'apartment',
          tone: 'purple',
          badge: '4.5★',
          meta: '1.6 km'
        },
        {
          primary: 'Skyline Residency',
          icon: 'domain',
          tone: 'blue',
          badge: 'New posts',
          meta: 'today'
        }
      ]
    },
    {
      title: 'People nearby',
      icon: 'groups',
      items: [
        {
          primary: 'Badminton partners',
          icon: 'sports_tennis',
          tone: 'green',
          badge: '7 active',
          meta: 'now'
        },
        {
          primary: 'Pet parents group',
          icon: 'pets',
          tone: 'amber',
          badge: '12 new',
          meta: 'members'
        }
      ]
    }
  ];
}
