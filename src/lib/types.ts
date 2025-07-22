import { LucideIcon } from 'lucide-react';

export type UserProfile = {
  userId: string; fullName: string; societyName: string; flatNumber: string; role: 'resident' | 'vendor' | 'security' | 'admin'; residencyType: 'owner' | 'tenant';
}
export type Complaint = {
  id: string; residentName: string; flatNumber: string; title: string; description: string; category: string; status: 'Pending' | 'In Progress' | 'Resolved' | 'Closed'; date: string;
};
export type Vendor = {
  id: string; userId: string; name: string; category: 'Groceries' | 'Milk' | 'Vegetables' | 'Plumber' | 'Electrician' | 'Cleaning' | 'Services'; image: string; isVerified: boolean; rating: number;
};
export type Notice = {
  id: string; title: string; content: string; date: string; author: string;
};
export type FinancialPool = {
    id: string; name: string; description: string; totalCollected: number; totalSpent: number; goalAmount?: number; societyName: string; createdAt: string;
};
export type Facility = {
    id: string; name: string; description: string; image: string; bookingCost: number;
};
// Add the Visitor type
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
