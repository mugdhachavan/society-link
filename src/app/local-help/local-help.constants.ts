import { HelpCategory, HelpFilters, HelpStatus, HelpUrgency } from './local-help.models';

export const HELP_CATEGORIES: HelpCategory[] = [
  'Cook',
  'Plumber',
  'Electrician',
  'Blood Donor',
  'Cab Sharing',
  'Sports Partner',
  'Tuition Teacher',
  'Laptop Repair',
  'Pet Sitter',
  'Medical Help'
];

export const HELP_URGENCY: HelpUrgency[] = ['Low', 'Medium', 'High', 'Emergency'];

export const HELP_STATUSES: HelpStatus[] = ['Open', 'In Progress', 'Solved'];

export const DEFAULT_HELP_FILTERS: HelpFilters = {
  category: 'Any',
  urgency: 'Any',
  status: 'Any'
};

export const CATEGORY_ICON: Record<HelpCategory, string> = {
  Cook: 'restaurant',
  Plumber: 'plumbing',
  Electrician: 'bolt',
  'Blood Donor': 'bloodtype',
  'Cab Sharing': 'local_taxi',
  'Sports Partner': 'sports_handball',
  'Tuition Teacher': 'school',
  'Laptop Repair': 'laptop_mac',
  'Pet Sitter': 'pets',
  'Medical Help': 'medical_services'
};

export const URGENCY_ICON: Record<HelpUrgency, string> = {
  Low: 'info',
  Medium: 'priority_high',
  High: 'report',
  Emergency: 'emergency'
};

