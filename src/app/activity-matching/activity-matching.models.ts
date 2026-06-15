export type ActivityType =
  | 'Pickleball'
  | 'Badminton'
  | 'Running'
  | 'Yoga'
  | 'Gym'
  | 'Football'
  | 'Walking'
  | 'Study Group';

export type DistanceFilter = '1 km' | '3 km' | '5 km' | 'Society only' | 'Any';

export type SkillLevel = 'Beginner' | 'Intermediate' | 'Advanced' | 'Any';

export type ActivityStatus = 'Open' | 'Full' | 'Completed';

export type TimeFilter = 'Any' | 'Morning' | 'Afternoon' | 'Evening';

export type GenderPreference = 'Any' | 'Women only' | 'Men only' | 'No preference';

export interface ActivityFilters {
  activityType: ActivityType | 'Any';
  distance: DistanceFilter;
  time: TimeFilter;
  skillLevel: SkillLevel;
  genderPreference: GenderPreference;
  status: ActivityStatus | 'Any';
}

export interface ActivityCreator {
  name: string;
  verified: boolean;
}

export interface ActivityRequest {
  id: string;
  activityName: string;
  activityType: ActivityType;
  dateISO: string;
  timeFrom: string;
  timeTo: string;
  location: string;
  distanceLabel: Exclude<DistanceFilter, 'Any'>;
  requiredParticipants: number;
  joinedParticipants: number;
  skillLevel: SkillLevel;
  genderPreference?: GenderPreference;
  visibilityRange: Exclude<DistanceFilter, 'Any'>;
  status: ActivityStatus;
  createdBy: ActivityCreator;
  description?: string;
  createdByMe?: boolean;
  joinedByMe?: boolean;
  requestSent?: boolean;
}
