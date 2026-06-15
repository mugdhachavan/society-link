import { BusinessCategory, BusinessFilters, DistanceFilter, RatingFilter } from './business.models';

export const BUSINESS_CATEGORIES: BusinessCategory[] = [
  'Cafe',
  'Medical',
  'Salon',
  'Gym',
  'Stationery',
  'Grocery',
  'Tiffin Service',
  'Home Cleaning',
  'Electrician',
  'Plumber',
  'Tutor',
  'Pet Care',
  'Courier',
  'Repair Services'
];

export const DISTANCE_FILTERS: DistanceFilter[] = ['Any', '1 km', '3 km', '5 km', 'Society only'];

export const RATING_FILTERS: RatingFilter[] = ['Any', '4.5+', '4.0+', '3.5+'];

export const DEFAULT_BUSINESS_FILTERS: BusinessFilters = {
  query: '',
  category: 'Any',
  distance: 'Any',
  rating: 'Any',
  verifiedOnly: false
};

export const CATEGORY_ICON: Record<BusinessCategory, string> = {
  Cafe: 'local_cafe',
  Medical: 'local_pharmacy',
  Salon: 'content_cut',
  Gym: 'fitness_center',
  Stationery: 'edit',
  Grocery: 'shopping_cart',
  'Tiffin Service': 'restaurant',
  'Home Cleaning': 'cleaning_services',
  Electrician: 'bolt',
  Plumber: 'plumbing',
  Tutor: 'school',
  'Pet Care': 'pets',
  Courier: 'local_shipping',
  'Repair Services': 'build'
};

