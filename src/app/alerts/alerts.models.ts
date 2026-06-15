export type AlertCategory =
  | 'Water Supply Issue'
  | 'Power Cut'
  | 'Road Blockage'
  | 'Suspicious Activity'
  | 'Lost Pet'
  | 'Emergency Help'
  | 'Heavy Rain'
  | 'Fire/Safety'
  | 'Lift Not Working'
  | 'Parking Problem';

export type AlertSeverity = 'Low' | 'Medium' | 'High' | 'Emergency';

export type AlertStatus = 'Active' | 'Resolved';

export type AlertVisibility = 'Society only' | '1 km' | '3 km' | '5 km' | 'Area public';

export interface AlertFilters {
  severity: AlertSeverity | 'Any';
  area: string | 'All areas';
  status: AlertStatus | 'Any';
}

export interface AlertUser {
  name: string;
  verified: boolean;
  role: 'resident' | 'societyAdmin';
}

export interface AlertItem {
  id: string;
  title: string;
  category: AlertCategory;
  severity: AlertSeverity;
  area: string;
  description: string;
  visibility: AlertVisibility;
  photoName?: string;
  notifyNearby: boolean;
  status: AlertStatus;
  createdAt: Date;
  postedBy: AlertUser;
}

