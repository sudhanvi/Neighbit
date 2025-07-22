'use client';
import { useState, useEffect, useCallback } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { useAuth } from '@/context/AuthContext';
import type { Complaint } from '@/lib/types';
import { Skeleton } from '@/components/ui/skeleton';

const statusVariant: Record<Complaint['status'], 'default' | 'secondary' | 'destructive' | 'outline'> = {
    'Pending': 'destructive',
    'In Progress': 'secondary',
    'Resolved': 'default',
    'Closed': 'outline'
};

export function RecentComplaintsCard() {
    const [complaints, setComplaints] = useState<Complaint[]>([]);
    const [loading, setLoading] = useState(true);
    const { profile } = useAuth();

    const fetchComplaints = useCallback(async () => {
        if (!profile?.societyName) return;
        setLoading(true);
        try {
            const response = await fetch(`/api/complaints?societyName=${encodeURIComponent(profile.societyName)}`);
            if (!response.ok) throw new Error('Failed to fetch complaints');
            const data = await response.json();
            // Show only the 5 most recent complaints on the dashboard
            setComplaints(data.slice(0, 5));
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    }, [profile]);

    useEffect(() => {
        fetchComplaints();
    }, [fetchComplaints]);

    return (
        <Card>
            <CardHeader>
                <CardTitle>Recent Complaints</CardTitle>
                <CardDescription>A quick look at the latest issues raised in the society.</CardDescription>
            </CardHeader>
            <CardContent>
                {loading ? (
                    <div className="space-y-2">
                        <Skeleton className="h-8 w-full" />
                        <Skeleton className="h-8 w-full" />
                        <Skeleton className="h-8 w-full" />
                    </div>
                ) : (
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Flat</TableHead>
                                <TableHead>Issue</TableHead>
                                <TableHead>Status</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {complaints.map((complaint) => (
                                <TableRow key={complaint.id}>
                                    <TableCell>{complaint.flatNumber}</TableCell>
                                    <TableCell>{complaint.title}</TableCell>
                                    <TableCell>
                                        <Badge variant={statusVariant[complaint.status]}>{complaint.status}</Badge>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                )}
            </CardContent>
        </Card>
    );
}
