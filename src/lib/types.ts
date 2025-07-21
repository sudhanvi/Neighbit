import { LucideIcon } from 'lucide-react';

export type Complaint = {
  id: string;
  residentName: string;
  flatNumber: string;
  title: string;
  description: string;
  category: string;
  status: 'Pending' | 'In Progress' | 'Resolved' | 'Closed';
  date: string;
};

export type Vendor = {
  id: string;
  name: string;
  category: 'Groceries' | 'Milk' | 'Vegetables' | 'Plumber' | 'Electrician' | 'Cleaning';
  image: string;
  isVerified: boolean;
  rating: number;
  'data-ai-hint': string;
};

export type Notice = {
  id: string;
  title: string;
  content: string;
  date: string;
  author: string;
};

export type User = {
    name: string;
    avatar: string;
};

export type Society = {
    name: string;
    address: string;
    city: string;
    state: string;
    pincode: string;
};

export type LocalService = {
    id: string;
    name: string;
    providerName: string;
    phone: string;
    description: string;
    icon: LucideIcon;
}
