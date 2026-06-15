export type BusinessCategory =
  | 'Cafe'
  | 'Medical'
  | 'Salon'
  | 'Gym'
  | 'Stationery'
  | 'Grocery'
  | 'Tiffin Service'
  | 'Home Cleaning'
  | 'Electrician'
  | 'Plumber'
  | 'Tutor'
  | 'Pet Care'
  | 'Courier'
  | 'Repair Services';

export type DistanceFilter = 'Any' | '1 km' | '3 km' | '5 km' | 'Society only';

export type RatingFilter = 'Any' | '4.5+' | '4.0+' | '3.5+';

export interface BusinessFilters {
  query: string;
  category: BusinessCategory | 'Any';
  distance: DistanceFilter;
  rating: RatingFilter;
  verifiedOnly: boolean;
}

export interface BusinessHours {
  todayLabel: string;
  status: 'Open' | 'Closed' | 'Closes soon';
}

export interface BusinessOffer {
  id: string;
  title: string;
  description: string;
  validTillISO: string;
  clicks: number;
  active: boolean;
}

export interface BusinessReview {
  id: string;
  userName: string;
  verified: boolean;
  rating: number;
  comment: string;
  createdAt: Date;
}

export interface Business {
  id: string;
  name: string;
  verified: boolean;
  category: BusinessCategory;
  categoryLabel?: string;
  address: string;
  area: string;
  distanceKm: number | null;
  distanceLabel: Exclude<DistanceFilter, 'Any'>;
  hours: BusinessHours;
  rating: number;
  reviewCount: number;
  phone: string;
  email: string;
  services: string[];
  photos: string[];
  coverImage: string;
  logoText: string;
  featured?: boolean;
  saved?: boolean;
  offers: BusinessOffer[];
  reviews: BusinessReview[];
}

export interface BusinessEnquiry {
  id: string;
  fromName: string;
  topic: string;
  createdAt: Date;
  status: 'New' | 'Replied' | 'Closed';
}

export interface BusinessOwnerStats {
  profileViews: number;
  enquiries: number;
  savedByUsers: number;
  reviews: number;
  postReach: number;
  offerClicks: number;
  profileCompleteness: number;
}

