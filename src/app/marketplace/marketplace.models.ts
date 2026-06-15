export type MarketplaceCategory =
  | 'Furniture'
  | 'Books'
  | 'Electronics'
  | 'Cycles'
  | 'Home Appliances'
  | 'Baby Products'
  | 'Free Giveaway'
  | 'Rental Items';

export type ItemCondition = 'New' | 'Like New' | 'Good' | 'Used' | 'Needs Repair';

export type ItemStatus = 'Available' | 'Reserved' | 'Sold' | 'Donated';

export type ContactPreference = 'Chat only' | 'Show mobile after accepted' | 'Email' | 'No direct contact';

export interface SellerInfo {
  name: string;
  verified: boolean;
}

export interface MarketplaceItem {
  id: string;
  name: string;
  category: MarketplaceCategory;
  price: number;
  condition: ItemCondition;
  location: string;
  description: string;
  images: string[];
  status: ItemStatus;
  contactPreference: ContactPreference;
  seller: SellerInfo;
  createdAt: Date;
  saved?: boolean;
}

export type PriceFilter = 'Any' | 'Free' | 'Under ₹500' | '₹500–₹2000' | '₹2000+';

export interface MarketplaceFilters {
  query: string;
  category: MarketplaceCategory | 'Any';
  price: PriceFilter;
  condition: ItemCondition | 'Any';
  location: string | 'All locations';
  status: ItemStatus | 'Any';
}

