export const INTEREST_OPTIONS = [
  'Sports',
  'Food',
  'Fitness',
  'Events',
  'Local Help',
  'Business Offers',
  'Buy/Sell',
  'Society Updates',
  'Safety Alerts',
  'Recommendations'
] as const;

export type InterestOption = (typeof INTEREST_OPTIONS)[number];

export const ROLE_OPTIONS = [
  {
    key: 'resident',
    title: 'Resident',
    icon: 'home',
    description:
      'Connect with neighbours, join groups, discover local events, and get help nearby.'
  },
  {
    key: 'business',
    title: 'Business Owner',
    icon: 'storefront',
    description:
      'Reach nearby residents, showcase offers, and build trust with verified reviews.'
  },
  {
    key: 'admin',
    title: 'Society Admin',
    icon: 'shield',
    description:
      'Manage society announcements, verify residents, and streamline community updates.'
  }
] as const;
