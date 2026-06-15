export type AdminStatus = 'Active' | 'Inactive' | 'Blocked' | 'Pending' | 'Approved' | 'Rejected' | 'Resolved' | 'Dismissed';

export interface AdminUserRow {
  id: string;
  name: string;
  email: string;
  role: 'Resident' | 'Society Admin' | 'Business Owner';
  area: string;
  verified: boolean;
  joinDate: Date;
  status: 'Active' | 'Inactive' | 'Blocked';
}

export interface BusinessVerificationRow {
  id: string;
  businessName: string;
  ownerName: string;
  category: string;
  area: string;
  submittedAt: Date;
  status: 'Pending' | 'Approved' | 'Rejected';
}

export interface SocietyVerificationRow {
  id: string;
  societyName: string;
  adminName: string;
  area: string;
  totalMembers: number;
  status: 'Pending' | 'Approved' | 'Rejected';
}

export interface ReportRow {
  id: string;
  reportType: 'Spam' | 'Harassment' | 'Scam' | 'Hate speech' | 'Nudity' | 'Violence' | 'Other';
  reportedBy: string;
  target: string;
  reason: string;
  priority: 'Low' | 'Medium' | 'High';
  createdAt: Date;
  status: 'Open' | 'Resolved' | 'Dismissed';
}

export interface ModerationItem {
  id: string;
  content: string;
  postedBy: string;
  category: string;
  reportCount: number;
  topReason: string;
  status: 'Queued' | 'Kept' | 'Removed';
}

export interface CategoryRow {
  id: string;
  name: string;
  type: 'Post' | 'Business' | 'Alert' | 'Marketplace' | 'Event';
  status: 'Active' | 'Disabled';
}

export interface BlockedUserRow {
  id: string;
  name: string;
  email: string;
  reason: string;
  blockedAt: Date;
  blockedBy: string;
  status: 'Blocked' | 'Unblocked';
}

export interface AdminStats {
  totalUsers: number;
  totalBusinesses: number;
  totalSocieties: number;
  pendingVerifications: number;
  reportedPosts: number;
  activeAlerts: number;
  blockedUsers: number;
  platformEngagement: number; // %
}

