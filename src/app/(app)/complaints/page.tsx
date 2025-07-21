'use client';
import { useState, useEffect, useCallback } from 'react';
import { ComplaintForm } from "@/components/complaints/complaint-form";
import { ComplaintsTable } from "@/components/complaints/complaints-table";
import type { Complaint } from '@/lib/types';
import { useAuth } from '@/context/AuthContext';
import { Skeleton } from '@/components/ui/skeleton';
import { useToast } from '@/hooks/use-toast';

export default function ComplaintsPage() {
    const [complaints, setComplaints] = useState<Complaint[]>([]);
    const [loading, setLoading] = useState(true);
    const { user, profile } = useAuth();
    const { toast } = useToast();

    const fetchComplaints = useCallback(async () => {
        if (!profile) return;
        setLoading(true);
        try {
            const response = await fetch(`/api/complaints?societyName=${encodeURIComponent(profile.societyName)}`);
            if (!response.ok) {
                throw new Error('Failed to fetch complaints');
            }
            const data = await response.json();
            setComplaints(data);
        } catch (error) {
            console.error(error);
            toast({ title: "Error", description: "Could not fetch complaints.", variant: "destructive" });
        } finally {
            setLoading(false);
        }
    }, [profile, toast]);

    useEffect(() => {
        fetchComplaints();
    }, [fetchComplaints]);

    const handleAddComplaint = async (newComplaint: Omit<Complaint, 'id' | 'date' | 'residentName' | 'flatNumber' | 'status'>) => {
        if (!user || !profile) {
            toast({ title: "Error", description: "You must be logged in to file a complaint.", variant: "destructive"});
            return;
        }

        try {
            const response = await fetch('/api/complaints', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    ...newComplaint,
                    userId: user.uid,
                    residentName: profile.fullName,
                    flatNumber: profile.flatNumber,
                    societyName: profile.societyName,
                }),
            });

            if (!response.ok) {
                throw new Error('Failed to submit complaint');
            }
            
            toast({
                title: 'Complaint Submitted!',
                description: "We've received your complaint and it has been added to the list.",
            });
            // Refetch complaints to show the new one
            await fetchComplaints();
            return true; // Indicate success to the form
        } catch (error) {
            console.error(error);
            toast({ title: "Error", description: "Could not submit your complaint. Please try again.", variant: "destructive"});
            return false; // Indicate failure to the form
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
                <ComplaintsTable complaints={complaints} />
            </div>
        </div>
    );
}
