
'use client';

import { useState } from 'react';
import { ComplaintForm } from "@/components/complaints/complaint-form";
import { ComplaintsTable } from "@/components/complaints/complaints-table";
import { complaints as initialComplaints } from '@/lib/data';
import type { Complaint } from '@/lib/types';

export default function ComplaintsPage() {
    const [complaints, setComplaints] = useState<Complaint[]>(initialComplaints);

    const handleAddComplaint = (newComplaint: Omit<Complaint, 'id' | 'date' | 'residentName' | 'flatNumber'>) => {
        const complaintToAdd: Complaint = {
            id: `COM-${String(complaints.length + 1).padStart(3, '0')}`,
            residentName: 'Jane Doe', // Assuming the logged in user
            flatNumber: 'A-502', // Assuming the logged in user's flat
            date: new Date().toISOString().split('T')[0],
            ...newComplaint,
        };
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
