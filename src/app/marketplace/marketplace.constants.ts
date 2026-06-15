import { MarketplaceCategory, MarketplaceFilters, PriceFilter } from './marketplace.models';

export const MARKETPLACE_CATEGORIES: MarketplaceCategory[] = [
  'Furniture',
  'Books',
  'Electronics',
  'Cycles',
  'Home Appliances',
  'Baby Products',
  'Free Giveaway',
  'Rental Items'
];

export const CONDITIONS = ['Any', 'New', 'Like New', 'Good', 'Used', 'Needs Repair'] as const;

export const STATUSES = ['Any', 'Available', 'Reserved', 'Sold', 'Donated'] as const;

export const PRICE_FILTERS: PriceFilter[] = ['Any', 'Free', 'Under ₹500', '₹500–₹2000', '₹2000+'];

export const CATEGORY_ICON: Record<MarketplaceCategory, string> = {
  Furniture: 'chair',
  Books: 'menu_book',
  Electronics: 'devices',
  Cycles: 'pedal_bike',
  'Home Appliances': 'kitchen',
  'Baby Products': 'child_friendly',
  'Free Giveaway': 'redeem',
  'Rental Items': 'schedule'
};

export const DEFAULT_MARKETPLACE_FILTERS: MarketplaceFilters = {
  query: '',
  category: 'Any',
  price: 'Any',
  condition: 'Any',
  location: 'All locations',
  status: 'Any'
};

