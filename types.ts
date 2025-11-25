
export enum Category {
  MEDICAL = 'Medical',
  EDUCATION = 'Education',
  EMERGENCY = 'Emergency',
  COMMUNITY = 'Community',
  NONPROFIT = 'Non-Profit'
}

export enum VerificationStatus {
  PENDING = 'Pending',
  VERIFIED = 'Verified',
  REJECTED = 'Rejected'
}

export interface Update {
  id: string;
  date: string;
  content: string;
  imageUrl?: string;
}

export interface Donation {
  id: string;
  fundraiserId: string;
  amount: number;
  donorName: string; // "Anonymous" if hidden
  isAnonymous?: boolean; // New flag for visibility
  message?: string;
  timestamp: string;
}

export interface Fundraiser {
  id: string;
  title: string;
  organizer: string;
  description: string;
  targetAmount: number;
  raisedAmount: number;
  imageUrl: string;
  category: Category;
  status: VerificationStatus;
  location: string;
  donorCount: number;
  updates: Update[];
  recentDonations: Donation[];
  createdAt: string;
  isUrgent?: boolean; // New flag for urgent micro-donation logic
}

export interface PaymentMethod {
  id: string;
  type: 'Visa' | 'Mastercard' | 'Amex' | 'PayPal';
  last4: string;
  expiry: string;
  isDefault: boolean;
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  location: string;
  bio: string;
  avatarUrl: string;
  paymentMethods: PaymentMethod[];
}
