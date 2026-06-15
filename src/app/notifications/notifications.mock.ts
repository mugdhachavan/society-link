import { AppNotification, NotificationPreferences } from './notifications.models';

export function defaultNotificationPreferences(): NotificationPreferences {
  return {
    activityRequests: true,
    businessEnquiries: true,
    societyAnnouncements: true,
    emergencyAlerts: true,
    eventReminders: true,
    marketplaceMessages: true,
    recommendationReplies: true
  };
}

export function seedNotifications(now = new Date()): AppNotification[] {
  const minutesAgo = (n: number) => new Date(now.getTime() - n * 60_000);
  const hoursAgo = (n: number) => new Date(now.getTime() - n * 60 * 60_000);
  const daysAgo = (n: number) => new Date(now.getTime() - n * 24 * 60 * 60_000);

  return [
    {
      id: 'n1',
      type: 'Activity join request',
      group: 'Activity',
      title: 'New activity join request',
      message: 'Riya wants to join your Pickleball activity today at 6 PM.',
      icon: 'sports_tennis',
      createdAt: minutesAgo(14),
      read: false,
      actionLabel: 'View request',
      actionRoute: '/app/activity-matching'
    },
    {
      id: 'n2',
      type: 'New comment',
      group: 'Recommendations',
      title: 'New comment on your post',
      message: '“Great suggestion — thanks!” on your Local Help recommendation.',
      icon: 'mode_comment',
      createdAt: minutesAgo(42),
      read: false,
      actionLabel: 'Open',
      actionRoute: '/app/local-help'
    },
    {
      id: 'n3',
      type: 'Emergency alert',
      group: 'Alerts',
      title: 'Emergency alert',
      message: 'Water leakage reported near Block B. Avoid the basement area.',
      icon: 'warning',
      createdAt: hoursAgo(2),
      read: false,
      actionLabel: 'View details',
      actionRoute: '/app/alerts'
    },
    {
      id: 'n4',
      type: 'Society announcement',
      group: 'Society',
      title: 'Society announcement',
      message: 'Maintenance payment deadline extended to the 7th of this month.',
      icon: 'campaign',
      createdAt: hoursAgo(7),
      read: true,
      actionLabel: 'View',
      actionRoute: '/app/societies'
    },
    {
      id: 'n5',
      type: 'Business enquiry',
      group: 'Business',
      title: 'New business enquiry',
      message: 'Bluebird Cafe: “Do you have outdoor seating available this evening?”',
      icon: 'support_agent',
      createdAt: hoursAgo(10),
      read: false,
      actionLabel: 'Reply',
      actionRoute: '/app/businesses'
    },
    {
      id: 'n6',
      type: 'Marketplace message',
      group: 'Marketplace',
      title: 'New marketplace message',
      message: 'Meera: “Pickup after 6 PM works. Shall I share the location?”',
      icon: 'storefront',
      createdAt: daysAgo(1),
      read: true,
      actionLabel: 'Open chat',
      actionRoute: '/app/messages'
    },
    {
      id: 'n7',
      type: 'Event reminder',
      group: 'Society',
      title: 'Event reminder',
      message: 'Community Yoga starts in 30 minutes at the clubhouse.',
      icon: 'event',
      createdAt: minutesAgo(5),
      read: false,
      actionLabel: 'View event',
      actionRoute: '/app/events'
    },
    {
      id: 'n8',
      type: 'Poll update',
      group: 'Society',
      title: 'Poll update',
      message: 'Society poll “Security gate timings” has new responses.',
      icon: 'poll',
      createdAt: hoursAgo(28),
      read: true,
      actionLabel: 'View poll',
      actionRoute: '/app/societies'
    },
    {
      id: 'n9',
      type: 'Recommendation reply',
      group: 'Recommendations',
      title: 'Reply to your recommendation',
      message: 'Aarav replied: “That plumber was excellent — thanks!”',
      icon: 'chat_bubble_outline',
      createdAt: hoursAgo(3),
      read: false,
      actionLabel: 'Open',
      actionRoute: '/app/local-help'
    }
  ];
}

