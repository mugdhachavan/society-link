export type NotificationType =
  | 'New comment'
  | 'Activity join request'
  | 'Business enquiry'
  | 'Society announcement'
  | 'Emergency alert'
  | 'Event reminder'
  | 'Poll update'
  | 'Marketplace message'
  | 'Recommendation reply';

export type NotificationGroup = 'Alerts' | 'Activity' | 'Society' | 'Business' | 'Marketplace' | 'Recommendations';

export interface AppNotification {
  id: string;
  type: NotificationType;
  group: NotificationGroup;
  title: string;
  message: string;
  icon: string;
  createdAt: Date;
  read: boolean;
  actionLabel?: string;
  actionRoute?: string;
}

export type NotificationFilter =
  | 'All'
  | 'Unread'
  | 'Alerts'
  | 'Activity'
  | 'Society'
  | 'Business'
  | 'Marketplace'
  | 'Recommendations';

export type NotificationPreferenceKey =
  | 'activityRequests'
  | 'businessEnquiries'
  | 'societyAnnouncements'
  | 'emergencyAlerts'
  | 'eventReminders'
  | 'marketplaceMessages'
  | 'recommendationReplies';

export type NotificationPreferences = Record<NotificationPreferenceKey, boolean>;

