import { EventItem } from './events.models';

export function seedEvents(now = new Date()): EventItem[] {
  const addDays = (d: number) => new Date(now.getTime() + d * 24 * 60 * 60 * 1000);

  const mk = (e: Omit<EventItem, 'id'>): EventItem => ({ ...e, id: crypto.randomUUID() });

  return [
    mk({
      title: 'Sunrise Yoga Session',
      category: 'Yoga Session',
      dateISO: addDays(1).toISOString(),
      startTime: '07:00',
      endTime: '08:00',
      location: 'Garden Deck',
      organizer: 'Green Meadows Society',
      maxParticipants: 30,
      joinedCount: 18,
      visibility: 'Society only',
      description: 'Beginner-friendly flow. Bring a mat + water bottle.',
      icon: 'self_improvement'
    }),
    mk({
      title: 'Pickleball Match (Doubles)',
      category: 'Pickleball Match',
      dateISO: addDays(0).toISOString(),
      startTime: '18:00',
      endTime: '19:30',
      location: 'Nearby Court',
      organizer: 'Aisha',
      maxParticipants: 8,
      joinedCount: 6,
      visibility: 'Public local',
      description: 'Intermediate pace. Bring paddle if possible.',
      icon: 'sports_tennis',
      joinedByMe: true
    }),
    mk({
      title: 'Society Meeting: Maintenance + Security',
      category: 'Society Meeting',
      dateISO: addDays(3).toISOString(),
      startTime: '18:30',
      endTime: '19:30',
      location: 'Clubhouse Hall',
      organizer: 'Society Admin',
      maxParticipants: 80,
      joinedCount: 44,
      visibility: 'Society only',
      description: 'Agenda: lift servicing, CCTV upgrades, monthly accounts.',
      icon: 'groups'
    }),
    mk({
      title: 'Garage Sale Weekend',
      category: 'Garage Sale',
      dateISO: addDays(2).toISOString(),
      startTime: '10:00',
      endTime: '14:00',
      location: 'Community Lawn',
      organizer: 'Residents Group',
      maxParticipants: 200,
      joinedCount: 120,
      visibility: 'Public local',
      description: 'Books, decor, kids items. Cash/UPI accepted.',
      imageUrl: 'https://images.unsplash.com/photo-1511988617509-a57c8a288659?auto=format&fit=crop&w=1200&q=60'
    }),
    mk({
      title: 'Blood Donation Camp',
      category: 'Blood Donation Camp',
      dateISO: addDays(5).toISOString(),
      startTime: '09:00',
      endTime: '13:00',
      location: 'Society Clubhouse',
      organizer: 'Health Committee',
      maxParticipants: 120,
      joinedCount: 52,
      visibility: 'Public local',
      description: 'Carry ID. Snacks provided. Please register to avoid queues.',
      icon: 'bloodtype'
    }),
    mk({
      title: 'Cafe Music Night: Acoustic',
      category: 'Cafe Music Night',
      dateISO: addDays(4).toISOString(),
      startTime: '20:00',
      endTime: '22:00',
      location: 'The Mocha House',
      organizer: 'The Mocha House',
      maxParticipants: 60,
      joinedCount: 38,
      visibility: 'Business customers',
      description: 'Live acoustic set + specials on beverages.',
      imageUrl: 'https://images.unsplash.com/photo-1487180144351-b8472da7d491?auto=format&fit=crop&w=1200&q=60',
      interestedByMe: true
    }),
    mk({
      title: 'Workshop: Basic First Aid',
      category: 'Workshop',
      dateISO: addDays(6).toISOString(),
      startTime: '17:00',
      endTime: '18:30',
      location: 'Library Room 1',
      organizer: 'Community Volunteers',
      maxParticipants: 40,
      joinedCount: 14,
      visibility: 'Invite only',
      description: 'Hands-on basics for emergency readiness.',
      icon: 'medical_services'
    }),
    mk({
      title: 'Local Clean-up Drive',
      category: 'Local Clean-up Drive',
      dateISO: addDays(7).toISOString(),
      startTime: '08:00',
      endTime: '10:00',
      location: 'Main Gate',
      organizer: 'Residents Group',
      maxParticipants: 100,
      joinedCount: 29,
      visibility: 'Public local',
      description: 'Gloves + bags provided. Families welcome!',
      icon: 'cleaning_services'
    })
  ];
}

