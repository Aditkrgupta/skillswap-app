// Fallback mock data for frontend
export const mockUsers = [
  {
    id: '1',
    name: 'John Doe',
    email: 'john@example.com',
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