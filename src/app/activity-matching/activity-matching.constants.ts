import { ActivityFilters, ActivityStatus, ActivityType, DistanceFilter, GenderPreference, SkillLevel, TimeFilter } from './activity-matching.models';

export const ACTIVITY_TYPES: ActivityType[] = [
  'Pickleball',
  'Badminton',
  'Running',
  'Yoga',
  'Gym',
  'Football',
  'Walking',
  'Study Group'
];

export const DISTANCE_FILTERS: DistanceFilter[] = ['Any', '1 km', '3 km', '5 km', 'Society only'];

export const SKILL_LEVELS: SkillLevel[] = ['Any', 'Beginner', 'Intermediate', 'Advanced'];

export const TIME_FILTERS: TimeFilter[] = ['Any', 'Morning', 'Afternoon', 'Evening'];

export const GENDER_PREFERENCES: GenderPreference[] = ['Any', 'No preference', 'Women only', 'Men only'];

export const STATUS_FILTERS: Array<ActivityStatus | 'Any'> = ['Any', 'Open', 'Full', 'Completed'];

export const DEFAULT_FILTERS: ActivityFilters = {
  activityType: 'Any',
  distance: 'Any',
  time: 'Any',
  skillLevel: 'Any',
  genderPreference: 'Any',
  status: 'Any'
};

export const ACTIVITY_TYPE_ICON: Record<ActivityType, string> = {
  Pickleball: 'sports_tennis',
  Badminton: 'sports_tennis',
  Running: 'directions_run',
  Yoga: 'self_improvement',
  Gym: 'fitness_center',
  Football: 'sports_soccer',
  Walking: 'directions_walk',
  'Study Group': 'menu_book'
};

