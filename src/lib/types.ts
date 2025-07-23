import { LucideIcon } from 'lucide-react';

export type UserProfile = { id: string; fullName: string; societyId: string; societyName: string; flatNumber: string; role: 'resident' | 'vendor' | 'security' | 'admin'; residencyType: 'owner' | 'tenant'; createdAt: string; };
export type Society = { id: string; name: string; address: string; city: string; state: string; pincode: string; };
export type Complaint = { id: string; userId: string; residentName: string; flatNumber: string; title: string; description: string; category: string; status: 'Pending' | 'In Progress' | 'Resolved' | 'Closed'; date: string; };
export type Vendor = { id: string; userId: string; name: string; category: string; phone: string; description: string; image: string; isVerified: boolean; rating: number; reviewCount: number; createdAt: string; };
export type Listing = { id: string; userId: string; name: string; price: number; description: string; status: 'Active' | 'Archived'; createdAt: string; }
export type Notice = { id: string; title: string; content: string; date: string; author: string; };
export type FinancialPool = { id: string; name: string; description: string; totalCollected: number; totalSpent: number; goalAmount?: number; societyName: string; createdAt: string; };
export type Visitor = { id: string; visitorName: string; flatNumber: string; vehicleNumber: string; societyName: string; checkInTime: string; checkOutTime?: string; status: 'Pending' | 'Approved' | 'Denied' | 'Checked-out'; };
export type Transaction = { id: string; vendorUserId: string; residentUserId: string; listingId: string; listingName: string; amount: number; status: 'Completed' | 'Pending' | 'Failed'; date: string; };

// New types for this feature
export type Review = {
    id: string;
    vendorId: string;
    userId: string;
    residentName: string;
    rating: number; // 1 to 5
    comment: string;
    createdAt: string;
};

export type Bill = {
    id: string;
    userId: string;
    title: string; // e.g., "Monthly Maintenance - July 2025"
    amount: number;
    dueDate: string;
    status: 'Paid' | 'Due';
};
