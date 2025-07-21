'use client';

import { useState } from 'react';
import { ComplaintForm } from "@/components/complaints/complaint-form";
import { ComplaintsTable } from "@/components/complaints/complaints-table";
import { complaints as initialComplaints, user as staticUser, society } from '@/lib/data';
import type { Complaint } from '@/lib/types';
import { useAuth } from '@/context/AuthContext';

export default function ComplaintsPage() {
    const [complaints, setComplaints] = useState<Complaint[]>(initialComplaints);
    const { user } = useAuth(); // Get the currently logged-in user

    const handleAddComplaint = (newComplaint: Omit<Complaint, 'id' | 'date' | 'residentName' | 'flatNumber'>) => {
        // In a real app, you would get residentName and flatNumber from the user's profile in your database.
        // For now, we'll use a mix of the authenticated user's info and static data.
        const complaintToAdd: Complaint = {
            id: `COM-${String(complaints.length + 1).padStart(3, '0')}`,
            residentName: user?.displayName || staticUser.name, 
            flatNumber: 'A-502', // This would come from the user's profile
            date: new Date().toISOString().split('T')[0],
            ...newComplaint,
        };
        // This update is temporary. In a real app, you would post this to your database
        // and then re-fetch the list of complaints.
        setComplaints(prevComplaints => [complaintToAdd, ...prevComplaints]);
    };

    return (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-1">
                <ComplaintForm onComplaintSubmit={handleAddComplaint} />
            </div>
            <div className="lg:col-span-2">
                <ComplaintsTable complaints={complaints} />
            </div>
        </div>
    );
}
