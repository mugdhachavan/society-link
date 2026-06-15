export type AppRole = 'resident' | 'business' | 'societyAdmin' | 'admin';

export type NavItem = {
  id: string;
  label: string;
  icon: string;
  route: string;
  tooltip?: string;
};

export const RESIDENT_NAV: NavItem[] = [
  { id: 'feed', label: 'Home Feed', icon: 'home', route: '/app/feed' },
  { id: 'match', label: 'Activity Matching', icon: 'sports_handball', route: '/app/activity-matching' },
  { id: 'help', label: 'Local Help', icon: 'volunteer_activism', route: '/app/local-help' },
  { id: 'biz', label: 'Businesses', icon: 'storefront', route: '/app/businesses' },
  { id: 'soc', label: 'Societies', icon: 'apartment', route: '/app/societies' },
  { id: 'alerts', label: 'Alerts', icon: 'warning', route: '/app/alerts' },
  { id: 'events', label: 'Events', icon: 'event', route: '/app/events' },
  { id: 'market', label: 'Marketplace', icon: 'shopping_bag', route: '/app/marketplace' },
  { id: 'messages', label: 'Messages', icon: 'chat', route: '/app/messages' },
  { id: 'notifs', label: 'Notifications', icon: 'notifications', route: '/app/notifications' },
  { id: 'profile', label: 'Profile', icon: 'person', route: '/app/profile' },
  { id: 'settings', label: 'Settings', icon: 'settings', route: '/app/settings' }
];

export const BUSINESS_NAV: NavItem[] = [
  { id: 'bizDash', label: 'Business Dashboard', icon: 'space_dashboard', route: '/app/business/dashboard' },
  { id: 'bizProfile', label: 'Business Profile', icon: 'store', route: '/app/business/profile' },
  { id: 'offers', label: 'Offers', icon: 'local_offer', route: '/app/business/offers' },
  { id: 'enq', label: 'Enquiries', icon: 'support_agent', route: '/app/business/enquiries' },
  { id: 'reviews', label: 'Reviews', icon: 'star_rate', route: '/app/business/reviews' },
  { id: 'analytics', label: 'Analytics', icon: 'analytics', route: '/app/business/analytics' }
];

export const SOCIETY_ADMIN_NAV: NavItem[] = [
  { id: 'socDash', label: 'Society Dashboard', icon: 'dashboard', route: '/app/society/dashboard' },
  { id: 'announce', label: 'Announcements', icon: 'campaign', route: '/app/society/announcements' },
  { id: 'members', label: 'Members', icon: 'groups', route: '/app/society/members' },
  { id: 'polls', label: 'Polls', icon: 'poll', route: '/app/society/polls' },
  { id: 'complaints', label: 'Complaints', icon: 'report_problem', route: '/app/society/complaints' },
  { id: 'events', label: 'Events', icon: 'event', route: '/app/society/events' },
  { id: 'verify', label: 'Verification Requests', icon: 'fact_check', route: '/app/society/verification' }
];

export const ADMIN_NAV: NavItem[] = [
  { id: 'adminDash', label: 'Admin Dashboard', icon: 'monitoring', route: '/app/admin/dashboard' },
  { id: 'users', label: 'User Management', icon: 'manage_accounts', route: '/app/admin/users' },
  { id: 'bizVerify', label: 'Business Verification', icon: 'verified', route: '/app/admin/business-verification' },
  { id: 'socVerify', label: 'Society Verification', icon: 'verified_user', route: '/app/admin/society-verification' },
  { id: 'reports', label: 'Reports', icon: 'summarize', route: '/app/admin/reports' },
  { id: 'moderation', label: 'Moderation', icon: 'gavel', route: '/app/admin/moderation' },
  { id: 'analytics', label: 'Analytics', icon: 'analytics', route: '/app/admin/analytics' },
  { id: 'categories', label: 'Categories', icon: 'category', route: '/app/admin/categories' }
];

export function navForRole(role: AppRole): NavItem[] {
  switch (role) {
    case 'business':
      return BUSINESS_NAV;
    case 'societyAdmin':
      return SOCIETY_ADMIN_NAV;
    case 'admin':
      return ADMIN_NAV;
    case 'resident':
    default:
      return RESIDENT_NAV;
  }
}

