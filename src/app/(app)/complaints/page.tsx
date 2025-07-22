'use client';
import { useState, useEffect, useCallback } from 'react';
import { ComplaintForm } from "@/components/complaints/complaint-form";
import { ComplaintsTable } from "@/components/complaints/complaints-table";
import type { Complaint } from '@/lib/types';
import { useAuth } from '@/context/AuthContext';
import { Skeleton } from '@/components/ui/skeleton';
import { useToast } from '@/hooks/use-toast';
import { EmptyState } from '@/components/ui/empty-state';
import { Wrench } from 'lucide-react';

export default function ComplaintsPage() {
    const [complaints, setComplaints] = useState<Complaint[]>([]);
    const [loading, setLoading] = useState(true);
    const { user, profile } = useAuth();
    const { toast } = useToast();

    const fetchComplaints = useCallback(async () => {
        if (!profile?.societyId) return;
        setLoading(true);
        try {
            const response = await fetch(`/api/complaints?societyId=${profile.societyId}`);
            if (!response.ok) throw new Error('Failed to fetch complaints');
            const data = await response.json();
            setComplaints(data);
        } catch (error) {
            toast({ title: "Error", description: "Could not fetch complaints.", variant: "destructive" });
        } finally {
            setLoading(false);
        }
    }, [profile, toast]);

    useEffect(() => {
        if (profile) {
            fetchComplaints();
        }
    }, [profile, fetchComplaints]);

    const handleAddComplaint = async (newComplaintData: Omit<Complaint, 'id' | 'date' | 'residentName' | 'flatNumber' | 'status'>) => {
        if (!user || !profile?.societyId) {
            toast({ title: "Error", description: "Your profile is incomplete.", variant: "destructive"});
            return false;
        }

        // --- Optimistic UI Update ---
        const optimisticComplaint: Complaint = {
            id: `temp-${Date.now()}`, // Temporary ID for the key
            residentName: profile.fullName,
            flatNumber: profile.flatNumber,
            date: new Date().toISOString(),
            status: 'Pending',
            ...newComplaintData,
        };
        
        // 1. Store the original state in case we need to roll back
        const previousComplaints = complaints;
        
        // 2. Immediately update the UI with the new complaint
        setComplaints(prevComplaints => [optimisticComplaint, ...prevComplaints]);
        // --- End of Optimistic Update ---

        try {
            const response = await fetch('/api/complaints', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ ...newComplaintData, userId: user.uid, residentName: profile.fullName, flatNumber: profile.flatNumber, societyId: profile.societyId }),
            });

            if (!response.ok) {
                throw new Error('Failed to submit complaint to the server.');
            }
            
            toast({ title: 'Complaint Submitted!', description: "Your complaint has been successfully saved." });
            // Refresh the list from the server to get the real data and ID
            await fetchComplaints();
            return true;

        } catch (error) {
            // 3. If the API call fails, roll back the UI to the previous state
            setComplaints(previousComplaints);
            toast({ title: "Error", description: "Could not submit your complaint. The change has been reverted.", variant: "destructive"});
            return false;
        }
    };

    if (loading) {
        return (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <Skeleton className="h-[500px] lg:col-span-1" />
                <Skeleton className="h-[600px] lg:col-span-2" />
            </div>
        )
    }

    return (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-1">
                <ComplaintForm onComplaintSubmit={handleAddComplaint} />
            </div>
            <div className="lg:col-span-2">
                {complaints.length > 0 ? (
                    <ComplaintsTable complaints={complaints} />
                ) : (
                    <EmptyState 
                        Icon={Wrench}
                        title="No Complaints Found"
                        description="Looks like everything is running smoothly! If you see an issue, log it here."
                    />
                )}
            </div>
        </div>
    );
}
