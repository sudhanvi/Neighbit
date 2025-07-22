'use client';
import { useState, useEffect, useCallback } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { MoreHorizontal } from 'lucide-react';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger, DropdownMenuSub, DropdownMenuSubTrigger, DropdownMenuSubContent, DropdownMenuPortal } from '@/components/ui/dropdown-menu';
import type { Complaint } from '@/lib/types';
import { useAuth } from '@/context/AuthContext';
import { useToast } from '@/hooks/use-toast';
import { Skeleton } from '@/components/ui/skeleton';

const statusVariant: Record<Complaint['status'], 'default' | 'secondary' | 'destructive' | 'outline'> = {
    'Pending': 'destructive', 'In Progress': 'secondary', 'Resolved': 'default', 'Closed': 'outline'
};
const statuses: Complaint['status'][] = ['Pending', 'In Progress', 'Resolved', 'Closed'];

export default function ComplaintManagementPage() {
    const [complaints, setComplaints] = useState<Complaint[]>([]);
    const [loading, setLoading] = useState(true);
    const { profile } = useAuth();
    const { toast } = useToast();

    const fetchComplaints = useCallback(async () => {
        if (!profile) return;
        setLoading(true);
        try {
            const response = await fetch(`/api/complaints?societyName=${encodeURIComponent(profile.societyName)}`);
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
        fetchComplaints();
    }, [fetchComplaints]);

    const handleStatusUpdate = async (complaintId: string, newStatus: Complaint['status']) => {
        try {
            const response = await fetch(`/api/complaints/${complaintId}`, {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ status: newStatus }),
            });
            if (!response.ok) throw new Error('Failed to update status');
            toast({ title: 'Status Updated', description: `Complaint has been marked as ${newStatus}.` });
            fetchComplaints(); // Refresh the list
        } catch (error) {
            toast({ title: "Error", description: "Could not update status.", variant: "destructive" });
        }
    };

    if (loading) {
        return <Skeleton className="h-[600px] w-full" />
    }

    return (
        <Card>
            <CardHeader>
                <CardTitle>Complaint Management</CardTitle>
                <CardDescription>View and manage all complaints for your society.</CardDescription>
            </CardHeader>
            <CardContent>
                <Table>
                    <TableHeader><TableRow><TableHead>Flat</TableHead><TableHead>Resident</TableHead><TableHead>Complaint</TableHead><TableHead>Date</TableHead><TableHead>Status</TableHead><TableHead>Actions</TableHead></TableRow></TableHeader>
                    <TableBody>
                        {complaints.map((c) => (
                            <TableRow key={c.id}>
                                <TableCell>{c.flatNumber}</TableCell>
                                <TableCell>{c.residentName}</TableCell>
                                <TableCell>{c.title}</TableCell>
                                <TableCell>{new Date(c.date).toLocaleDateString()}</TableCell>
                                <TableCell><Badge variant={statusVariant[c.status]}>{c.status}</Badge></TableCell>
                                <TableCell>
                                    <DropdownMenu>
                                        <DropdownMenuTrigger asChild><Button size="icon" variant="ghost"><MoreHorizontal className="h-4 w-4" /></Button></DropdownMenuTrigger>
                                        <DropdownMenuContent align="end">
                                            <DropdownMenuSub>
                                                <DropdownMenuSubTrigger>Update Status</DropdownMenuSubTrigger>
                                                <DropdownMenuPortal>
                                                <DropdownMenuSubContent>
                                                    {statuses.map(status => (
                                                        <DropdownMenuItem key={status} onClick={() => handleStatusUpdate(c.id, status)}>{status}</DropdownMenuItem>
                                                    ))}
                                                </DropdownMenuSubContent>
                                                </DropdownMenuPortal>
                                            </DropdownMenuSub>
                                            <DropdownMenuItem>Assign Vendor</DropdownMenuItem>
                                        </DropdownMenuContent>
                                    </DropdownMenu>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>
    );
}
