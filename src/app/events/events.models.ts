export type EventCategory =
  | 'Yoga Session'
  | 'Pickleball Match'
  | 'Society Meeting'
  | 'Festival Celebration'
  | 'Garage Sale'
  | 'Blood Donation Camp'
  | 'Cafe Music Night'
  | 'Workshop'
  | 'Local Clean-up Drive';

export type EventVisibility = 'Public local' | 'Society only' | 'Business customers' | 'Invite only';

export interface EventFilters {
  category: EventCategory | 'Any';
  date: Date | null;
}

export interface EventItem {
  id: string;
  title: string;
  category: EventCategory;
  dateISO: string;
  startTime: string;
  endTime: string;
  location: string;
  organizer: string;
  maxParticipants: number;
  joinedCount: number;
  visibility: EventVisibility;
  description?: string;
  imageUrl?: string;
  icon?: string;

  joinedByMe?: boolean;
  interestedByMe?: boolean;
}

