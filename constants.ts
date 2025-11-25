
import { Fundraiser, Category, VerificationStatus, User } from './types';

export const MOCK_USER: User = {
  id: 'u1',
  name: 'Alex Morgan',
  email: 'alex.morgan@example.com',
  phone: '(555) 123-4567',
  location: 'Portland, OR',
  bio: 'Believer in the power of community. Small acts of kindness change the world.',
  avatarUrl: 'https://i.pravatar.cc/150?img=68',
  paymentMethods: [
    {
      id: 'pm1',
      type: 'Visa',
      last4: '4242',
      expiry: '12/25',
      isDefault: true
    },
    {
      id: 'pm2',
      type: 'Mastercard',
      last4: '8899',
      expiry: '09/24',
      isDefault: false
    }
  ]
};

export const MOCK_FUNDRAISERS: Fundraiser[] = [
  {
    id: 'urgent-1',
    title: 'Emergency Insulin Supply',
    organizer: 'Elder Care Center',
    description: 'URGENT: We need to purchase a week supply of insulin for a resident whose insurance lapsed today. We only need $200 to cover this immediately. If 200 neighbors donate $1, this life-saving medication is secured.',
    targetAmount: 200,
    raisedAmount: 45,
    imageUrl: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&q=80&w=800',
    category: Category.MEDICAL,
    status: VerificationStatus.VERIFIED,
    location: 'Portland, OR',
    donorCount: 45,
    createdAt: '2023-10-30',
    isUrgent: true,
    updates: [],
    recentDonations: [
      {
        id: 'd-u1',
        fundraiserId: 'urgent-1',
        amount: 1,
        donorName: 'Sarah K.',
        timestamp: '2023-10-30T10:00:00Z'
      }
    ]
  },
  {
    id: '1',
    title: 'Emergency Surgery for Little Leo',
    organizer: 'Sarah Jenkins',
    description: 'Leo, a 5-year-old golden retriever, swallowed a toy and needs urgent surgery to remove the obstruction. The vet bills are estimated at $3,000, which is beyond our current means due to recent job loss. Leo is family, and we are desperate to save him. Verified invoices from City Vet Clinic attached.',
    targetAmount: 3000,
    raisedAmount: 1250,
    imageUrl: 'https://picsum.photos/id/237/800/600',
    category: Category.MEDICAL,
    status: VerificationStatus.VERIFIED,
    location: 'Portland, OR',
    donorCount: 45,
    createdAt: '2023-10-25',
    updates: [
      {
        id: 'u1',
        date: '2023-10-26',
        content: 'Leo is stable but in pain. Surgery is scheduled for tomorrow morning thanks to the initial donations!',
        imageUrl: 'https://picsum.photos/id/1025/400/300'
      }
    ],
    recentDonations: [
      {
        id: 'd1',
        fundraiserId: '1',
        amount: 50,
        donorName: 'Alice M.',
        message: 'Hope Leo gets better soon! Sending love.',
        timestamp: '2023-10-25T14:30:00Z'
      },
      {
        id: 'd2',
        fundraiserId: '1',
        amount: 20,
        donorName: 'Anonymous',
        timestamp: '2023-10-25T16:00:00Z'
      },
      {
        id: 'd3',
        fundraiserId: '1',
        amount: 100,
        donorName: 'The Smith Family',
        message: 'From one dog lover to another.',
        timestamp: '2023-10-26T09:15:00Z'
      }
    ]
  },
  {
    id: '2',
    title: 'Community Garden Restoration',
    organizer: 'Green Earth Initiative',
    description: 'Our local community garden was vandalized last week. Fences were broken and beds destroyed. We need funds to rebuild the infrastructure and buy new seedlings for the spring season. This garden feeds 50+ families in the neighborhood.',
    targetAmount: 1500,
    raisedAmount: 1450,
    imageUrl: 'https://picsum.photos/id/292/800/600',
    category: Category.COMMUNITY,
    status: VerificationStatus.VERIFIED,
    location: 'Detroit, MI',
    donorCount: 120,
    createdAt: '2023-10-20',
    updates: [],
    recentDonations: [
       {
        id: 'd4',
        fundraiserId: '2',
        amount: 10,
        donorName: 'Marcus',
        message: 'Keep growing!',
        timestamp: '2023-10-21T10:00:00Z'
      }
    ]
  },
  {
    id: '3',
    title: 'Laptops for After-School Coding Club',
    organizer: 'Tech for Teens',
    description: 'We are launching a free coding bootcamp for underprivileged youth in the downtown area. We need 10 refurbished laptops to get started. Help us bridge the digital divide.',
    targetAmount: 5000,
    raisedAmount: 550,
    imageUrl: 'https://picsum.photos/id/0/800/600',
    category: Category.EDUCATION,
    status: VerificationStatus.VERIFIED,
    location: 'Austin, TX',
    donorCount: 12,
    createdAt: '2023-10-28',
    updates: [],
    recentDonations: []
  },
  {
    id: '4',
    title: 'Help The Smiths Rebuild After Fire',
    organizer: 'John Doe',
    description: 'A devastating house fire took everything from the Smith family. They need immediate funds for temporary housing, clothes, and food while insurance claims are processed.',
    targetAmount: 10000,
    raisedAmount: 200,
    imageUrl: 'https://picsum.photos/id/1031/800/600',
    category: Category.EMERGENCY,
    status: VerificationStatus.PENDING,
    location: 'Chicago, IL',
    donorCount: 2,
    createdAt: '2023-10-29',
    updates: [],
    recentDonations: [
       {
        id: 'd5',
        fundraiserId: '4',
        amount: 200,
        donorName: 'Anonymous',
        timestamp: '2023-10-29T12:00:00Z'
      }
    ]
  }
];

export const CATEGORY_ICONS: Record<Category, string> = {
  [Category.MEDICAL]: '🏥',
  [Category.EDUCATION]: '🎓',
  [Category.EMERGENCY]: '🚨',
  [Category.COMMUNITY]: '🏡',
  [Category.NONPROFIT]: '🤝'
};
