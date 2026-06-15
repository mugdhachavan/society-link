import { UserProfile } from './profile.models';

export function seedUserProfile(): UserProfile {
  return {
    fullName: 'Priya Sharma',
    email: 'priya.sharma@example.com',
    mobile: '+91 98XXXXXX21',
    area: 'Bandra East',
    societyName: 'Green Heights Society',
    flatNumber: 'B-1204',
    role: 'Resident',
    verified: true,
    bio: 'Neighbour who loves community events, quick recommendations, and keeping the society helpful and safe.',
    interests: ['Pickleball', 'Community Events', 'Fitness', 'Pets', 'Cafe Hopping'],
    skills: ['Event planning', 'First aid', 'Photography', 'Negotiation', 'Excel'],
    avatarText: 'PS',
    avatarColor: '#2563eb',
    privacy: {
      hideExactAddress: true,
      showOnlyAreaName: true,
      allowMessagesFrom: 'Verified only',
      womenOnlyActivityVisibility: false,
      hidePhoneNumber: true,
      emergencyContactEnabled: true
    },
    trustScore: 82,
    trustLabel: 'Trusted Neighbor',
    trust: {
      verifiedProfile: true,
      societyMembership: true,
      helpfulResponses: 24,
      completedActivities: 7,
      spamReports: 0,
      positiveFeedback: 58
    },
    badges: [
      'Helpful Neighbor',
      'Verified Resident',
      'Top Recommender',
      'Quick Responder',
      'Community Volunteer'
    ]
  };
}

