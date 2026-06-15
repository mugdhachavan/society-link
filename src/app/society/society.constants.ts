import { SocietyFilters } from './society.models';

export const DEFAULT_SOCIETY_FILTERS: SocietyFilters = {
  query: '',
  area: 'All areas'
};

export const SOCIETY_POST_CATEGORIES = [
  'Maintenance Discussion',
  'Security Alerts',
  'Parking Issues',
  'Water Updates',
  'Events',
  'Lost and Found',
  'Maid/Cook Recommendations',
  'Notice Board'
] as const;

export const FEATURE_CARDS = [
  { title: 'Maintenance Discussion', icon: 'build_circle', desc: 'Track repairs and updates.' },
  { title: 'Security Alerts', icon: 'shield', desc: 'Share verified safety notices.' },
  { title: 'Parking Issues', icon: 'local_parking', desc: 'Resolve parking conflicts calmly.' },
  { title: 'Water Updates', icon: 'water_drop', desc: 'Schedule, outages, tanker updates.' },
  { title: 'Events', icon: 'event', desc: 'Community events and meetups.' },
  { title: 'Lost and Found', icon: 'search', desc: 'Report and recover items.' },
  { title: 'Maid/Cook Recommendations', icon: 'restaurant', desc: 'Trusted help recommendations.' },
  { title: 'Polls', icon: 'poll', desc: 'Vote on society decisions.' },
  { title: 'Complaint Tracking', icon: 'report_problem', desc: 'Raise issues transparently.' },
  { title: 'Notice Board', icon: 'campaign', desc: 'Official notices and updates.' }
] as const;

