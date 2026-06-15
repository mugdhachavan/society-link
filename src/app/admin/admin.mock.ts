import {
  AdminStats,
  AdminUserRow,
  BlockedUserRow,
  BusinessVerificationRow,
  CategoryRow,
  ModerationItem,
  ReportRow,
  SocietyVerificationRow
} from './admin.models';

export function seedAdminStats(): AdminStats {
  return {
    totalUsers: 12842,
    totalBusinesses: 486,
    totalSocieties: 142,
    pendingVerifications: 27,
    reportedPosts: 19,
    activeAlerts: 4,
    blockedUsers: 33,
    platformEngagement: 62
  };
}

export function seedUsers(now = new Date()): AdminUserRow[] {
  const daysAgo = (n: number) => new Date(now.getTime() - n * 24 * 60 * 60_000);
  return [
    {
      id: 'u1',
      name: 'Priya Sharma',
      email: 'priya.sharma@example.com',
      role: 'Resident',
      area: 'Bandra East',
      verified: true,
      joinDate: daysAgo(120),
      status: 'Active'
    },
    {
      id: 'u2',
      name: 'Aarav Mehta',
      email: 'aarav.mehta@example.com',
      role: 'Resident',
      area: 'Khar West',
      verified: false,
      joinDate: daysAgo(18),
      status: 'Active'
    },
    {
      id: 'u3',
      name: 'Riya Singh',
      email: 'riya.singh@example.com',
      role: 'Society Admin',
      area: 'Santacruz',
      verified: true,
      joinDate: daysAgo(260),
      status: 'Active'
    },
    {
      id: 'u4',
      name: 'Kabir Jain',
      email: 'kabir.jain@example.com',
      role: 'Business Owner',
      area: 'Dadar',
      verified: true,
      joinDate: daysAgo(40),
      status: 'Inactive'
    },
    {
      id: 'u5',
      name: 'Neha Kapoor',
      email: 'neha.kapoor@example.com',
      role: 'Resident',
      area: 'Kurla',
      verified: false,
      joinDate: daysAgo(7),
      status: 'Blocked'
    }
  ];
}

export function seedBusinessVerifications(now = new Date()): BusinessVerificationRow[] {
  const daysAgo = (n: number) => new Date(now.getTime() - n * 24 * 60 * 60_000);
  return [
    {
      id: 'b1',
      businessName: 'Bluebird Cafe',
      ownerName: 'Kunal Shah',
      category: 'Cafe',
      area: 'Bandra East',
      submittedAt: daysAgo(2),
      status: 'Pending'
    },
    {
      id: 'b2',
      businessName: 'Sharma Plumbing',
      ownerName: 'Rakesh Sharma',
      category: 'Home Services',
      area: 'Santacruz',
      submittedAt: daysAgo(6),
      status: 'Approved'
    },
    {
      id: 'b3',
      businessName: 'FitZone Gym',
      ownerName: 'Meera Iyer',
      category: 'Fitness',
      area: 'Khar West',
      submittedAt: daysAgo(1),
      status: 'Pending'
    }
  ];
}

export function seedSocietyVerifications(): SocietyVerificationRow[] {
  return [
    { id: 's1', societyName: 'Green Heights Society', adminName: 'Riya Singh', area: 'Bandra East', totalMembers: 412, status: 'Approved' },
    { id: 's2', societyName: 'Sunrise Residency', adminName: 'Aman Verma', area: 'Dadar', totalMembers: 260, status: 'Pending' },
    { id: 's3', societyName: 'Lakeview Towers', adminName: 'Nisha Patel', area: 'Khar West', totalMembers: 332, status: 'Rejected' }
  ];
}

export function seedReports(now = new Date()): ReportRow[] {
  const hoursAgo = (n: number) => new Date(now.getTime() - n * 60 * 60_000);
  return [
    {
      id: 'r1',
      reportType: 'Scam',
      reportedBy: 'Priya Sharma',
      target: 'Post: “Selling iPhone 15 for ₹8,000”',
      reason: 'Suspicious pricing and repeated reposting.',
      priority: 'High',
      createdAt: hoursAgo(3),
      status: 'Open'
    },
    {
      id: 'r2',
      reportType: 'Harassment',
      reportedBy: 'Aarav Mehta',
      target: 'User: Neha Kapoor',
      reason: 'Abusive language in messages.',
      priority: 'High',
      createdAt: hoursAgo(9),
      status: 'Open'
    },
    {
      id: 'r3',
      reportType: 'Spam',
      reportedBy: 'Riya Singh',
      target: 'Post: “Join my group for rewards”',
      reason: 'Irrelevant promotional content.',
      priority: 'Medium',
      createdAt: hoursAgo(20),
      status: 'Resolved'
    }
  ];
}

export function seedModerationQueue(): ModerationItem[] {
  return [
    {
      id: 'm1',
      content: 'Selling “brand new” airpods, DM for quick deal. Payment first only.',
      postedBy: 'Neha Kapoor',
      category: 'Marketplace',
      reportCount: 6,
      topReason: 'Scam',
      status: 'Queued'
    },
    {
      id: 'm2',
      content: 'This society is useless, everyone is terrible.',
      postedBy: 'Kabir Jain',
      category: 'Feed',
      reportCount: 3,
      topReason: 'Harassment',
      status: 'Queued'
    }
  ];
}

export function seedCategories(): CategoryRow[] {
  return [
    { id: 'c1', name: 'General', type: 'Post', status: 'Active' },
    { id: 'c2', name: 'Safety', type: 'Alert', status: 'Active' },
    { id: 'c3', name: 'Cafe', type: 'Business', status: 'Active' },
    { id: 'c4', name: 'Furniture', type: 'Marketplace', status: 'Active' },
    { id: 'c5', name: 'Sports', type: 'Event', status: 'Active' },
    { id: 'c6', name: 'Promotions', type: 'Post', status: 'Disabled' }
  ];
}

export function seedBlockedUsers(now = new Date()): BlockedUserRow[] {
  const daysAgo = (n: number) => new Date(now.getTime() - n * 24 * 60 * 60_000);
  return [
    {
      id: 'bu1',
      name: 'Neha Kapoor',
      email: 'neha.kapoor@example.com',
      reason: 'Repeated scam reports',
      blockedAt: daysAgo(3),
      blockedBy: 'Admin Asha',
      status: 'Blocked'
    },
    {
      id: 'bu2',
      name: 'Rahul Nair',
      email: 'rahul.nair@example.com',
      reason: 'Harassment in comments',
      blockedAt: daysAgo(10),
      blockedBy: 'Admin Asha',
      status: 'Blocked'
    }
  ];
}

