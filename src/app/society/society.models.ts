export type SocietyVerification = 'Verified' | 'Pending' | 'Not Verified';

export interface SocietyFilters {
  query: string;
  area: string | 'All areas';
}

export interface Society {
  id: string;
  name: string;
  area: string;
  memberCount: number;
  verification: SocietyVerification;
  adminApprovalRequired: boolean;
  joined?: boolean;
  joinRequestSent?: boolean;
  inviteOnly?: boolean;
  inviteCodeHint?: string;
}

export interface SocietyJoinRequest {
  societyId: string;
  societyName: string;
  inviteCode: string;
  flatNumber: string;
  tower?: string;
  residentName: string;
  mobile: string;
  proofFileName?: string;
}

export interface SocietyUser {
  id: string;
  name: string;
  flat: string;
  tower?: string;
  verified: boolean;
  role: 'member' | 'admin';
}

export interface MemberApprovalRequest {
  id: string;
  residentName: string;
  flat: string;
  tower?: string;
  mobileMasked: string;
  createdAt: Date;
}

export interface SocietyAnnouncement {
  id: string;
  title: string;
  body: string;
  createdAt: Date;
  createdBy: string;
  pinned?: boolean;
}

export interface SocietyPost {
  id: string;
  category:
    | 'Maintenance Discussion'
    | 'Security Alerts'
    | 'Parking Issues'
    | 'Water Updates'
    | 'Events'
    | 'Lost and Found'
    | 'Maid/Cook Recommendations'
    | 'Notice Board';
  title: string;
  body: string;
  createdAt: Date;
  createdBy: string;
  tags?: string[];
}

export interface SocietyPollOption {
  id: string;
  label: string;
  votes: number;
}

export interface SocietyPoll {
  id: string;
  question: string;
  options: SocietyPollOption[];
  expiresAt: Date;
  createdAt: Date;
  createdBy: string;
  viewerVotedOptionId?: string;
}

export type ComplaintStatus = 'Open' | 'In Progress' | 'Resolved';
export type ComplaintPriority = 'Low' | 'Medium' | 'High';

export interface SocietyComplaint {
  id: string;
  title: string;
  category: 'Security' | 'Water' | 'Parking' | 'Cleanliness' | 'Lift' | 'Noise' | 'Other';
  raisedBy: string;
  flat: string;
  status: ComplaintStatus;
  priority: ComplaintPriority;
  assignedTo?: string;
  createdAt: Date;
}

export interface SocietyEvent {
  id: string;
  title: string;
  when: string;
  where: string;
  createdAt: Date;
}

