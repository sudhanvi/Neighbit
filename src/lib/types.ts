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
  userId: string;
  name: string;
  category: 'Groceries' | 'Milk' | 'Vegetables' | 'Plumber' | 'Electrician' | 'Cleaning' | 'Services';
  image: string;
  isVerified: boolean;
  rating: number;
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
};

export type FinancialPool = {
    id: string;
    name: string;
    description: string;
    totalCollected: number;
    totalSpent: number;
    goalAmount?: number;
    societyName: string;
    createdAt: string;
};

export type Transaction = {
    id:string;
    poolId: string;
    residentName: string;
    flatNumber: string;
    amount: number;
    type: 'contribution' | 'expense';
    description: string;
    date: string;
};

export type Visitor = {
    id: string;
    visitorName: string;
    flatNumber: string;
    vehicleNumber: string;
    societyName: string;
    checkInTime: string;
    checkOutTime?: string;
    status: 'Pending' | 'Approved' | 'Denied' | 'Checked-out';
};

// New types for Facility Bookings
export type Facility = {
    id: string;
    name: string;
    description: string;
    image: string;
    bookingCost: number; // Cost per slot
};

export type Booking = {
    id: string;
    facilityId: string;
    userId: string;
    residentName: string;
    flatNumber: string;
    bookingDate: string;
    timeSlot: string; // e.g., "4 PM - 6 PM"
    status: 'Confirmed' | 'Pending Payment';
};
