import type { LucideIcon } from 'lucide-react';

export type UserProfile = {
  id: string;
  fullName: string;
  societyId: string;
  societyName: string;
  flatNumber: string;
  role: 'resident' | 'vendor' | 'security' | 'admin';
  residencyType?: 'owner' | 'tenant';
  createdAt?: string;
  userId?: string;
};
export type User = { name: string; avatar: string };
export type Society = { id?: string; name: string; address: string; city?: string; state?: string; pincode?: string };
export type Complaint = { id: string; userId?: string; residentName: string; flatNumber: string; title: string; description: string; category: string; status: 'Pending' | 'In Progress' | 'Resolved' | 'Closed'; date: string };
export type Vendor = { id: string; userId?: string; name: string; category: string; phone?: string; description?: string; image: string; isVerified: boolean; rating: number; reviewCount?: number; createdAt?: string; 'data-ai-hint'?: string };
export type Listing = { id: string; userId: string; name: string; price: number; description: string; status: 'Active' | 'Archived'; createdAt: string };
export type Notice = { id: string; title: string; content: string; date: string; author: string };
export type Notification = { id: string; message: string; href: string; isRead: boolean; createdAt: string };
export type LocalService = { id: string; name: string; providerName: string; phone: string; description: string; icon: LucideIcon };
export type Facility = { id: string; name: string; description: string; image: string };
export type FinancialPool = { id: string; name: string; description: string; totalCollected: number; totalSpent: number; goalAmount?: number; societyName: string; createdAt: string };
export type Visitor = { id: string; visitorName: string; flatNumber: string; vehicleNumber: string; societyName: string; checkInTime: string; checkOutTime?: string; status: 'Pending' | 'Approved' | 'Denied' | 'Checked-out' };
export type Transaction = { id: string; vendorUserId: string; residentUserId: string; listingId: string; listingName: string; amount: number; status: 'Completed' | 'Pending' | 'Failed'; date: string };
export type Review = { id: string; vendorId: string; userId: string; residentName: string; rating: number; comment: string; createdAt: string };
export type Bill = { id: string; userId: string; title: string; amount: number; dueDate: string; status: 'Paid' | 'Due' };
