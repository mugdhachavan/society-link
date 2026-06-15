import { ChatConversation } from './messages.models';

export function seedConversations(now = new Date()): ChatConversation[] {
  const minutesAgo = (n: number) => new Date(now.getTime() - n * 60_000);
  const hoursAgo = (n: number) => new Date(now.getTime() - n * 60 * 60_000);

  return [
    {
      id: 'c1',
      type: 'Activity',
      title: 'Aarav (Pickleball)',
      avatarText: 'AP',
      avatarColor: '#2563eb',
      online: true,
      unreadCount: 2,
      messages: [
        {
          id: 'm1',
          sender: 'them',
          text: 'Hey! Want to play pickleball this Saturday evening?',
          createdAt: hoursAgo(6)
        },
        {
          id: 'm2',
          sender: 'me',
          text: 'Yes! What time works for you?',
          createdAt: hoursAgo(6)
        },
        {
          id: 'm3',
          sender: 'them',
          text: '7 PM at the community court?',
          createdAt: minutesAgo(55)
        },
        {
          id: 'm4',
          sender: 'them',
          text: 'I can bring extra paddles if needed.',
          createdAt: minutesAgo(52)
        }
      ]
    },
    {
      id: 'c2',
      type: 'Business',
      title: 'Bluebird Cafe',
      avatarText: 'BC',
      avatarColor: '#0f766e',
      online: false,
      lastSeenAt: minutesAgo(18),
      unreadCount: 1,
      messages: [
        {
          id: 'm1',
          sender: 'me',
          text: 'Hi! Do you have outdoor seating available today?',
          createdAt: hoursAgo(3)
        },
        {
          id: 'm2',
          sender: 'them',
          text: 'Yes, we do. Would you like to book a table for 2?',
          createdAt: minutesAgo(22)
        },
        {
          id: 'm3',
          sender: 'them',
          text: 'We also have a live acoustic set from 8 PM.',
          createdAt: minutesAgo(20)
        }
      ]
    },
    {
      id: 'c3',
      type: 'Marketplace',
      title: 'Meera (Seller)',
      avatarText: 'MS',
      avatarColor: '#7c3aed',
      online: true,
      unreadCount: 0,
      messages: [
        {
          id: 'm1',
          sender: 'them',
          text: 'Hi! The study table is still available.',
          createdAt: hoursAgo(12)
        },
        {
          id: 'm2',
          sender: 'me',
          text: 'Great. Can you share dimensions and pickup time?',
          createdAt: hoursAgo(11)
        },
        {
          id: 'm3',
          sender: 'them',
          text: '120x60 cm. Pickup anytime after 6 PM.',
          createdAt: minutesAgo(70)
        }
      ]
    },
    {
      id: 'c4',
      type: 'Society',
      title: 'Society Admin',
      avatarText: 'SA',
      avatarColor: '#b45309',
      online: false,
      lastSeenAt: hoursAgo(1),
      unreadCount: 3,
      messages: [
        {
          id: 'm1',
          sender: 'them',
          text: 'Reminder: Maintenance payment due by 5th.',
          createdAt: hoursAgo(9)
        },
        {
          id: 'm2',
          sender: 'them',
          text: 'Water supply will be off tomorrow 10–12 for tank cleaning.',
          createdAt: hoursAgo(2)
        },
        {
          id: 'm3',
          sender: 'me',
          text: 'Thanks for the update.',
          createdAt: hoursAgo(2)
        },
        {
          id: 'm4',
          sender: 'them',
          text: 'Also, please park in your allotted slots only.',
          createdAt: minutesAgo(40)
        }
      ]
    },
    {
      id: 'c5',
      type: 'Personal',
      title: 'Local Help: Riya',
      avatarText: 'LR',
      avatarColor: '#be123c',
      online: true,
      unreadCount: 1,
      messages: [
        {
          id: 'm1',
          sender: 'me',
          text: 'Any good plumber nearby for a quick fix?',
          createdAt: hoursAgo(5)
        },
        {
          id: 'm2',
          sender: 'them',
          text: 'Yes! Try Sharma Plumbing (near Gate 2). Very reliable.',
          createdAt: minutesAgo(16)
        }
      ]
    }
  ];
}

