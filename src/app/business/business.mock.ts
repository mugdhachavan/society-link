import { Business, BusinessReview } from './business.models';

export function seedBusinesses(now = new Date()): Business[] {
  const daysAgo = (d: number) => new Date(now.getTime() - d * 24 * 60 * 60 * 1000);

  const reviews = (items: Array<{ id: string; name: string; verified: boolean; rating: number; comment: string; days: number }>): BusinessReview[] =>
    items.map((x) => ({
      id: x.id,
      userName: x.name,
      verified: x.verified,
      rating: x.rating,
      comment: x.comment,
      createdAt: daysAgo(x.days)
    }));

  const mk = (b: Omit<Business, 'saved'>): Business => ({ ...b, saved: false });

  return [
    mk({
      id: 'b1',
      name: 'The Mocha House',
      verified: true,
      category: 'Cafe',
      categoryLabel: 'Cafe · Coffee · Snacks',
      address: 'Bandra East, Mumbai',
      area: 'Bandra East',
      distanceKm: 1.2,
      distanceLabel: '3 km',
      hours: { status: 'Open', todayLabel: 'Open Today: 8 AM – 10 PM' },
      rating: 4.5,
      reviewCount: 128,
      phone: '+91 90000 11111',
      email: 'hello@mochahouse.example',
      services: ['Dine-in', 'Takeaway', 'Wi-Fi', 'Breakfast'],
      photos: [
        'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=60',
        'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1200&q=60'
      ],
      coverImage: 'https://images.unsplash.com/photo-1445116572660-236099ec97a0?auto=format&fit=crop&w=1200&q=60',
      logoText: 'MH',
      featured: true,
      offers: [
        {
          id: 'o1',
          title: '15% off on breakfast combos',
          description: 'Valid weekdays 8–11 AM. Dine-in only.',
          validTillISO: new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000).toISOString(),
          clicks: 84,
          active: true
        }
      ],
      reviews: reviews([
        { id: 'r1', name: 'Aisha', verified: true, rating: 5, comment: 'Great ambience and coffee. Very friendly staff.', days: 4 },
        { id: 'r2', name: 'Rohan', verified: false, rating: 4, comment: 'Good cappuccino. Slightly crowded on weekends.', days: 12 }
      ])
    }),
    mk({
      id: 'b2',
      name: 'MediCare Pharmacy',
      verified: true,
      category: 'Medical',
      categoryLabel: 'Medical · Pharmacy · Essentials',
      address: 'Khar West, Mumbai',
      area: 'Khar West',
      distanceKm: 2.8,
      distanceLabel: '3 km',
      hours: { status: 'Closes soon', todayLabel: 'Open Today: 9 AM – 9 PM' },
      rating: 4.2,
      reviewCount: 64,
      phone: '+91 90000 22222',
      email: 'care@medicare.example',
      services: ['Delivery', 'Medicines', 'Health essentials'],
      photos: ['https://images.unsplash.com/photo-1580281657527-47f249e8f7a2?auto=format&fit=crop&w=1200&q=60'],
      coverImage: 'https://images.unsplash.com/photo-1580281657527-47f249e8f7a2?auto=format&fit=crop&w=1200&q=60',
      logoText: 'MP',
      featured: true,
      offers: [],
      reviews: reviews([{ id: 'r3', name: 'Meera', verified: true, rating: 4, comment: 'Quick delivery and good availability.', days: 7 }])
    }),
    mk({
      id: 'b3',
      name: 'QuickFix Laptop Repairs',
      verified: false,
      category: 'Repair Services',
      categoryLabel: 'Repair Services · Laptop · Mobile',
      address: 'Santacruz, Mumbai',
      area: 'Santacruz',
      distanceKm: 4.6,
      distanceLabel: '5 km',
      hours: { status: 'Open', todayLabel: 'Open Today: 11 AM – 8 PM' },
      rating: 4.0,
      reviewCount: 41,
      phone: '+91 90000 33333',
      email: 'support@quickfix.example',
      services: ['Diagnostics', 'SSD upgrade', 'Screen replacement'],
      photos: ['https://images.unsplash.com/photo-1518779578993-ec3579fee39f?auto=format&fit=crop&w=1200&q=60'],
      coverImage: 'https://images.unsplash.com/photo-1518779578993-ec3579fee39f?auto=format&fit=crop&w=1200&q=60',
      logoText: 'QF',
      offers: [
        {
          id: 'o2',
          title: 'Free diagnostics this week',
          description: 'Valid for laptop issues. Parts extra.',
          validTillISO: new Date(now.getTime() + 5 * 24 * 60 * 60 * 1000).toISOString(),
          clicks: 22,
          active: true
        }
      ],
      reviews: reviews([{ id: 'r4', name: 'Nidhi', verified: true, rating: 4, comment: 'Honest advice and transparent pricing.', days: 16 }])
    }),
    mk({
      id: 'b4',
      name: 'A+ Home Cleaning',
      verified: true,
      category: 'Home Cleaning',
      address: 'Kurla, Mumbai',
      area: 'Kurla',
      distanceKm: 1.0,
      distanceLabel: '1 km',
      hours: { status: 'Open', todayLabel: 'Open Today: 7 AM – 7 PM' },
      rating: 4.6,
      reviewCount: 92,
      phone: '+91 90000 44444',
      email: 'hello@aplusclean.example',
      services: ['Deep cleaning', 'Kitchen/bathroom', 'Weekly plans'],
      photos: ['https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=1200&q=60'],
      coverImage: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=1200&q=60',
      logoText: 'AC',
      offers: [],
      reviews: reviews([{ id: 'r5', name: 'Arjun', verified: true, rating: 5, comment: 'Very punctual and thorough.', days: 9 }])
    }),
    mk({
      id: 'b5',
      name: 'TopTutor Academy',
      verified: false,
      category: 'Tutor',
      address: 'Dadar, Mumbai',
      area: 'Dadar',
      distanceKm: 3.4,
      distanceLabel: '5 km',
      hours: { status: 'Closed', todayLabel: 'Open Today: 4 PM – 8 PM' },
      rating: 3.8,
      reviewCount: 25,
      phone: '+91 90000 55555',
      email: 'join@toptutor.example',
      services: ['Maths', 'Science', 'Board prep'],
      photos: ['https://images.unsplash.com/photo-1529070538774-1843cb3265df?auto=format&fit=crop&w=1200&q=60'],
      coverImage: 'https://images.unsplash.com/photo-1529070538774-1843cb3265df?auto=format&fit=crop&w=1200&q=60',
      logoText: 'TT',
      offers: [],
      reviews: reviews([{ id: 'r6', name: 'Zara', verified: false, rating: 4, comment: 'Helpful teachers and good notes.', days: 25 }])
    })
  ];
}

