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
import apiClient from '@/lib/api-client';

const statusVariant: Record<Complaint['status'], 'default' | 'secondary' | 'destructive' | 'outline'> = { 'Pending': 'destructive', 'In Progress': 'secondary', 'Resolved': 'default', 'Closed': 'outline' };
const statuses: Complaint['status'][] = ['Pending', 'In Progress', 'Resolved', 'Closed'];

export default function ComplaintManagementPage() {
    const [complaints, setComplaints] = useState<Complaint[]>([]);
    const [loading, setLoading] = useState(true);
    const { profile } = useAuth();
    const { toast } = useToast();

    const fetchComplaints = useCallback(async () => { /* ... fetch logic ... */ }, [profile, toast]);
    useEffect(() => { fetchComplaints(); }, [fetchComplaints]);

    const handleStatusUpdate = async (complaintId: string, newStatus: Complaint['status']) => {
        try {
            await apiClient.patch(`/api/complaints/${complaintId}`, { status: newStatus });
            toast({ title: 'Status Updated', description: `Complaint marked as ${newStatus}.` });
            fetchComplaints();
        } catch (error: any) {
            toast({ title: "Error", description: error.message, variant: "destructive" });
        }
    };

    if (loading) { return <Skeleton className="h-[600px] w-full" /> }

    return (
        <Card>
            <CardHeader><CardTitle>Complaint Management</CardTitle><CardDescription>Manage all society complaints.</CardDescription></CardHeader>
            <CardContent>
                <Table><TableHeader>...</TableHeader><TableBody>
                    {complaints.map((c) => (
                        <TableRow key={c.id}>
                            <TableCell>{c.flatNumber}</TableCell>
                            <TableCell>{c.title}</TableCell>
                            <TableCell><Badge variant={statusVariant[c.status]}>{c.status}</Badge></TableCell>
                            <TableCell>
                                <DropdownMenu>
                                    <DropdownMenuTrigger asChild><Button size="icon" variant="ghost"><MoreHorizontal className="h-4 w-4" /></Button></DropdownMenuTrigger>
                                    <DropdownMenuContent align="end">
                                        <DropdownMenuSub><DropdownMenuSubTrigger>Update Status</DropdownMenuSubTrigger><DropdownMenuPortal><DropdownMenuSubContent>
                                            {statuses.map(status => (<DropdownMenuItem key={status} onClick={() => handleStatusUpdate(c.id, status)}>{status}</DropdownMenuItem>))}
                                        </DropdownMenuSubContent></DropdownMenuPortal></DropdownMenuSub>
                                    </DropdownMenuContent>
                                </DropdownMenu>
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody></Table>
            </CardContent>
        </Card>
    );
}
