export type HelpCategory =
  | 'Cook'
  | 'Plumber'
  | 'Electrician'
  | 'Blood Donor'
  | 'Cab Sharing'
  | 'Sports Partner'
  | 'Tuition Teacher'
  | 'Laptop Repair'
  | 'Pet Sitter'
  | 'Medical Help';

export type HelpUrgency = 'Low' | 'Medium' | 'High' | 'Emergency';

export type HelpStatus = 'Open' | 'In Progress' | 'Solved';

export type ContactPreference = 'Chat only' | 'Show mobile after request accepted' | 'Email' | 'No direct contact';

export type VisibilityRange = '1 km' | '3 km' | '5 km' | 'Society only';

export interface HelpFilters {
  category: HelpCategory | 'Any';
  urgency: HelpUrgency | 'Any';
  status: HelpStatus | 'Any';
}

export interface HelpUser {
  name: string;
  verified: boolean;
}

export interface HelpRequest {
  id: string;
  title: string;
  category: HelpCategory;
  urgency: HelpUrgency;
  area: string;
  preferredTime?: string;
  description: string;
  status: HelpStatus;
  postedAt: Date;
  postedBy: HelpUser;
  contactPreference: ContactPreference;
  visibility: VisibilityRange;

  saved?: boolean;
  solvedByMe?: boolean;
}

export interface RecommendationPost {
  id: string;
  question: string;
  category?: HelpCategory;
  area: string;
  postedAt: Date;
  postedBy: HelpUser;
  suggestedAnswers: number;
  upvotes: number;
  saved?: boolean;
}

