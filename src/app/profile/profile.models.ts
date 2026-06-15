export interface ProfilePrivacySettings {
  hideExactAddress: boolean;
  showOnlyAreaName: boolean;
  allowMessagesFrom: 'Everyone' | 'Verified only' | 'No one';
  womenOnlyActivityVisibility: boolean;
  hidePhoneNumber: boolean;
  emergencyContactEnabled: boolean;
}

export interface TrustScoreBreakdown {
  verifiedProfile: boolean;
  societyMembership: boolean;
  helpfulResponses: number;
  completedActivities: number;
  spamReports: number;
  positiveFeedback: number;
}

export interface UserProfile {
  fullName: string;
  email: string;
  mobile: string;
  area: string;
  societyName: string;
  flatNumber?: string;
  role: 'Resident' | 'Society Admin' | 'Business Owner';
  verified: boolean;
  bio: string;
  interests: string[];
  skills: string[];
  avatarText: string;
  avatarColor: string;
  privacy: ProfilePrivacySettings;
  trustScore: number; // 0..100
  trustLabel: string;
  trust: TrustScoreBreakdown;
  badges: string[];
}

