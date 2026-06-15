import {
  MemberApprovalRequest,
  Society,
  SocietyAnnouncement,
  SocietyComplaint,
  SocietyEvent,
  SocietyPoll,
  SocietyPost,
  SocietyUser
} from './society.models';

export function seedSocieties(): Society[] {
  return [
    {
      id: 's1',
      name: 'Green Meadows Residency',
      area: 'Bandra East',
      memberCount: 842,
      verification: 'Verified',
      adminApprovalRequired: true,
      inviteOnly: false
    },
    {
      id: 's2',
      name: 'Palm Grove Society',
      area: 'Khar West',
      memberCount: 512,
      verification: 'Verified',
      adminApprovalRequired: true,
      inviteOnly: true,
      inviteCodeHint: 'Ask your society admin'
    },
    {
      id: 's3',
      name: 'Skyline Heights',
      area: 'Santacruz',
      memberCount: 390,
      verification: 'Pending',
      adminApprovalRequired: true
    },
    {
      id: 's4',
      name: 'Riverfront Towers',
      area: 'Kurla',
      memberCount: 610,
      verification: 'Not Verified',
      adminApprovalRequired: false
    }
  ];
}

export function seedSocietyDashboard(now = new Date()): {
  society: Society;
  members: SocietyUser[];
  approvalRequests: MemberApprovalRequest[];
  announcements: SocietyAnnouncement[];
  posts: SocietyPost[];
  polls: SocietyPoll[];
  complaints: SocietyComplaint[];
  events: SocietyEvent[];
} {
  const hoursAgo = (h: number) => new Date(now.getTime() - h * 60 * 60 * 1000);
  const daysAgo = (d: number) => new Date(now.getTime() - d * 24 * 60 * 60 * 1000);

  const society: Society = {
    id: 's1',
    name: 'Green Meadows Residency',
    area: 'Bandra East',
    memberCount: 842,
    verification: 'Verified',
    adminApprovalRequired: true,
    joined: true
  };

  const members: SocietyUser[] = [
    { id: 'm1', name: 'Society Admin', flat: 'A-101', tower: 'A', verified: true, role: 'admin' },
    { id: 'm2', name: 'Aisha', flat: 'B-1204', tower: 'B', verified: true, role: 'member' },
    { id: 'm3', name: 'Rohan', flat: 'C-402', tower: 'C', verified: false, role: 'member' },
    { id: 'm4', name: 'Meera', flat: 'A-909', tower: 'A', verified: true, role: 'member' },
    { id: 'm5', name: 'Arjun', flat: 'D-210', tower: 'D', verified: true, role: 'member' }
  ];

  const approvalRequests: MemberApprovalRequest[] = [
    { id: 'ar1', residentName: 'Zara', flat: 'B-305', tower: 'B', mobileMasked: '+91 ******4321', createdAt: hoursAgo(5) },
    { id: 'ar2', residentName: 'Nidhi', flat: 'C-1101', tower: 'C', mobileMasked: '+91 ******9911', createdAt: daysAgo(1) }
  ];

  const announcements: SocietyAnnouncement[] = [
    {
      id: 'a1',
      title: 'Water supply interruption (Tonight)',
      body: 'Water will be off from 11:30 PM to 2:00 AM due to pipeline maintenance. Please store water in advance.',
      createdAt: hoursAgo(6),
      createdBy: 'Society Admin',
      pinned: true
    },
    {
      id: 'a2',
      title: 'Lift servicing schedule',
      body: 'Lift B will be serviced on Saturday 10 AM – 1 PM. Please use stairs or other lifts during this time.',
      createdAt: daysAgo(2),
      createdBy: 'Maintenance Team'
    }
  ];

  const posts: SocietyPost[] = [
    {
      id: 'p1',
      category: 'Parking Issues',
      title: 'Blocking slot near B2 ramp',
      body: 'Please avoid parking in the turning area near B2 ramp. Emergency vehicles need clear passage.',
      createdAt: hoursAgo(9),
      createdBy: 'Aisha',
      tags: ['Parking', 'Safety']
    },
    {
      id: 'p2',
      category: 'Lost and Found',
      title: 'Found: Kids water bottle',
      body: 'Found a blue bottle near Garden entrance. Claim with details.',
      createdAt: hoursAgo(15),
      createdBy: 'Rohan',
      tags: ['Found', 'Garden']
    },
    {
      id: 'p3',
      category: 'Maintenance Discussion',
      title: 'AC drain leak in corridor',
      body: 'Corridor near A-9th floor has water puddles. Likely AC drain leak. Please check your drain outlets.',
      createdAt: daysAgo(1),
      createdBy: 'Meera',
      tags: ['Maintenance']
    }
  ];

  const polls: SocietyPoll[] = [
    {
      id: 'poll1',
      question: 'Preferred timing for weekly garbage pickup?',
      options: [
        { id: 'o1', label: '7:00–8:00 AM', votes: 42 },
        { id: 'o2', label: '8:00–9:00 AM', votes: 55 },
        { id: 'o3', label: '9:00–10:00 AM', votes: 18 }
      ],
      expiresAt: new Date(now.getTime() + 4 * 24 * 60 * 60 * 1000),
      createdAt: daysAgo(1),
      createdBy: 'Society Admin'
    }
  ];

  const complaints: SocietyComplaint[] = [
    {
      id: 'c1',
      title: 'Streetlight near gate not working',
      category: 'Security',
      raisedBy: 'Arjun',
      flat: 'D-210',
      status: 'Open',
      priority: 'High',
      assignedTo: 'Security Supervisor',
      createdAt: hoursAgo(20)
    },
    {
      id: 'c2',
      title: 'Water leakage in basement',
      category: 'Water',
      raisedBy: 'Meera',
      flat: 'A-909',
      status: 'In Progress',
      priority: 'Medium',
      assignedTo: 'Maintenance Team',
      createdAt: daysAgo(2)
    }
  ];

  const events: SocietyEvent[] = [
    { id: 'e1', title: 'Weekend Yoga Session', when: 'Sunday 7:00 AM', where: 'Garden Deck', createdAt: daysAgo(1) },
    { id: 'e2', title: 'Kids Drawing Contest', when: 'Saturday 5:00 PM', where: 'Clubhouse', createdAt: daysAgo(3) }
  ];

  return { society, members, approvalRequests, announcements, posts, polls, complaints, events };
}

