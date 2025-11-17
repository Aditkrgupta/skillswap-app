const { v4: uuidv4 } = require('uuid');

// In-memory data storage
let users = [
  {
    id: '1',
    name: 'John Doe',
    email: 'john@example.com',
    password: '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', // password
    bio: 'Web developer with 5 years of experience',
    location: 'New York, NY',
    skillsOffered: [
      {
        id: '1',
        name: 'JavaScript',
        level: 'Expert',
        description: 'Full-stack JavaScript development',
        category: 'Programming'
      },
      {
        id: '2',
        name: 'React',
        level: 'Advanced',
        description: 'React and React Native development',
        category: 'Programming'
      }
    ],
    skillsWanted: [
      {
        id: '1',
        name: 'Graphic Design',
        level: 'Beginner'
      }
    ],
    avatar: 'JD',
    rating: 4.8,
    completedSwaps: 12
  },
  {
    id: '2',
    name: 'Sarah Wilson',
    email: 'sarah@example.com',
    password: '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', // password
    bio: 'Graphic designer and photographer',
    location: 'Los Angeles, CA',
    skillsOffered: [
      {
        id: '3',
        name: 'Graphic Design',
        level: 'Expert',
        description: 'Adobe Creative Suite, logo design, branding',
        category: 'Design'
      },
      {
        id: '4',
        name: 'Photography',
        level: 'Advanced',
        description: 'Portrait and landscape photography',
        category: 'Art'
      }
    ],
    skillsWanted: [
      {
        id: '2',
        name: 'Web Development',
        level: 'Beginner'
      }
    ],
    avatar: 'SW',
    rating: 4.9,
    completedSwaps: 8
  }
];

let skillSwaps = [
  {
    id: '1',
    requesterId: '1',
    providerId: '2',
    skillOffered: {
      name: 'JavaScript',
      description: 'Web development lessons'
    },
    skillRequested: {
      name: 'Graphic Design',
      description: 'Logo design basics'
    },
    status: 'accepted',
    proposedDate: new Date('2024-01-15'),
    location: 'Virtual',
    messages: [
      {
        id: '1',
        userId: '1',
        text: 'Hi Sarah, I\'d love to learn graphic design from you!',
        timestamp: new Date('2024-01-10')
      },
      {
        id: '2',
        userId: '2',
        text: 'Great! I\'d be happy to teach you. I want to learn web development too.',
        timestamp: new Date('2024-01-10')
      }
    ]
  }
];

module.exports = { users, skillSwaps };