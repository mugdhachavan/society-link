import { EventCategory, EventFilters } from './events.models';

export const EVENT_CATEGORIES: EventCategory[] = [
  'Yoga Session',
  'Pickleball Match',
  'Society Meeting',
  'Festival Celebration',
  'Garage Sale',
  'Blood Donation Camp',
  'Cafe Music Night',
  'Workshop',
  'Local Clean-up Drive'
];

export const DEFAULT_EVENT_FILTERS: EventFilters = {
  category: 'Any',
  date: null
};

export const CATEGORY_ICON: Record<EventCategory, string> = {
  'Yoga Session': 'self_improvement',
  'Pickleball Match': 'sports_tennis',
  'Society Meeting': 'apartment',
  'Festival Celebration': 'celebration',
  'Garage Sale': 'storefront',
  'Blood Donation Camp': 'bloodtype',
  'Cafe Music Night': 'music_note',
  Workshop: 'handyman',
  'Local Clean-up Drive': 'cleaning_services'
};

