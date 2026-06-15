import { MarketplaceItem } from './marketplace.models';

export function seedMarketplaceItems(now = new Date()): MarketplaceItem[] {
  const minutesAgo = (m: number) => new Date(now.getTime() - m * 60_000);
  const mk = (i: Omit<MarketplaceItem, 'id'>): MarketplaceItem => ({ ...i, id: crypto.randomUUID() });

  return [
    mk({
      name: 'Ergonomic Office Chair',
      category: 'Furniture',
      price: 3500,
      condition: 'Good',
      location: 'Bandra East',
      description: 'Comfortable chair, 1 year used. Minor scratches. Pickup only.',
      images: ['https://images.unsplash.com/photo-1598300053652-5d1f2ae14f75?auto=format&fit=crop&w=1200&q=60'],
      status: 'Available',
      contactPreference: 'Chat only',
      seller: { name: 'Zara', verified: false },
      createdAt: minutesAgo(55),
      saved: true
    }),
    mk({
      name: 'Harry Potter Box Set (Paperback)',
      category: 'Books',
      price: 1200,
      condition: 'Like New',
      location: 'Khar West',
      description: 'Complete set, barely used. Great condition.',
      images: ['https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=1200&q=60'],
      status: 'Available',
      contactPreference: 'Email',
      seller: { name: 'Meera', verified: true },
      createdAt: minutesAgo(140)
    }),
    mk({
      name: 'Old Study Table (Solid wood)',
      category: 'Furniture',
      price: 0,
      condition: 'Used',
      location: 'Santacruz',
      description: 'Free giveaway. Sturdy. Needs polish. First come first serve.',
      images: ['https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1200&q=60'],
      status: 'Donated',
      contactPreference: 'Chat only',
      seller: { name: 'Aisha', verified: true },
      createdAt: minutesAgo(420)
    }),
    mk({
      name: 'Microwave Oven (20L)',
      category: 'Home Appliances',
      price: 2500,
      condition: 'Good',
      location: 'Bandra East',
      description: 'Working perfectly. Includes glass plate. Negotiable.',
      images: ['https://images.unsplash.com/photo-1584269600464-37b1b58a9fe7?auto=format&fit=crop&w=1200&q=60'],
      status: 'Reserved',
      contactPreference: 'Show mobile after accepted',
      seller: { name: 'Rohan', verified: false },
      createdAt: minutesAgo(95)
    }),
    mk({
      name: 'Bicycle (Hybrid, Medium)',
      category: 'Cycles',
      price: 6500,
      condition: 'Used',
      location: 'Kurla',
      description: 'Good for commute. Needs minor brake adjustment.',
      images: ['https://images.unsplash.com/photo-1502741126161-b048400d8c6e?auto=format&fit=crop&w=1200&q=60'],
      status: 'Available',
      contactPreference: 'Chat only',
      seller: { name: 'Arjun', verified: true },
      createdAt: minutesAgo(210)
    }),
    mk({
      name: 'Playpen (Foldable)',
      category: 'Baby Products',
      price: 1800,
      condition: 'Like New',
      location: 'Dadar',
      description: 'Barely used. Easy fold. Good fabric condition.',
      images: ['https://images.unsplash.com/photo-1516627145497-ae6968895b74?auto=format&fit=crop&w=1200&q=60'],
      status: 'Sold',
      contactPreference: 'No direct contact',
      seller: { name: 'Nidhi', verified: true },
      createdAt: minutesAgo(780)
    }),
    mk({
      name: 'Laptop Stand + Wireless Mouse',
      category: 'Electronics',
      price: 499,
      condition: 'Good',
      location: 'Bandra East',
      description: 'Both items together. Mouse battery not included.',
      images: ['https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=1200&q=60'],
      status: 'Available',
      contactPreference: 'Chat only',
      seller: { name: 'Society Admin', verified: true },
      createdAt: minutesAgo(35)
    }),
    mk({
      name: 'Projector (Weekend rental)',
      category: 'Rental Items',
      price: 800,
      condition: 'Good',
      location: 'Khar West',
      description: 'Rent for weekend movie night. Deposit required (mock).',
      images: ['https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=1200&q=60'],
      status: 'Available',
      contactPreference: 'Chat only',
      seller: { name: 'Meera', verified: true },
      createdAt: minutesAgo(300)
    })
  ];
}

