'use client';
import { useState, useEffect, useCallback } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { MoreHorizontal, ChevronLeft, ChevronRight } from 'lucide-react';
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
    const [nextCursor, setNextCursor] = useState<string | null>(null);
    const [currentPage, setCurrentPage] = useState(1);
    const [cursorHistory, setCursorHistory] = useState<(string | null)[]>([null]);

    const { profile } = useAuth();
    const { toast } = useToast();

    const fetchComplaints = useCallback(async (cursor: string | null) => {
        if (!profile?.societyId) return;
        setLoading(true);
        try {
            const url = cursor ? `/api/complaints?societyId=${profile.societyId}&lastVisible=${cursor}` : `/api/complaints?societyId=${profile.societyId}`;
            const response = await fetch(url);
            if (!response.ok) throw new Error('Failed to fetch complaints');
            const data = await response.json();
            setComplaints(data.complaints);
            setNextCursor(data.nextCursor);
        } catch (error) {
            toast({ title: "Error", description: "Could not fetch complaints.", variant: "destructive" });
        } finally {
            setLoading(false);
        }
    }, [profile, toast]);

    useEffect(() => {
        fetchComplaints(null);
    }, [fetchComplaints]);
    
    const handleNextPage = () => {
        if (!nextCursor) return;
        setCursorHistory([...cursorHistory, nextCursor]);
        setCurrentPage(currentPage + 1);
        fetchComplaints(nextCursor);
    };

    const handlePrevPage = () => {
        if (currentPage <= 1) return;
        const newCursorHistory = cursorHistory.slice(0, -1);
        const prevCursor = newCursorHistory[newCursorHistory.length - 1];
        setCursorHistory(newCursorHistory);
        setCurrentPage(currentPage - 1);
        fetchComplaints(prevCursor);
    };

    const handleStatusUpdate = async (complaintId: string, newStatus: Complaint['status']) => {
        // ... (status update logic remains the same)
    };

    return (
        <Card>
            <CardHeader>
                <CardTitle>Complaint Management</CardTitle>
                <CardDescription>View and manage all complaints for your society.</CardDescription>
            </CardHeader>
            <CardContent>
                 {loading ? (<Skeleton className="h-[400px] w-full" />) : (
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
                                                <DropdownMenuPortal><DropdownMenuSubContent>{statuses.map(status => (<DropdownMenuItem key={status} onClick={() => handleStatusUpdate(c.id, status)}>{status}</DropdownMenuItem>))}</DropdownMenuSubContent></DropdownMenuPortal>
                                            </DropdownMenuSub>
                                            <DropdownMenuItem>Assign Vendor</DropdownMenuItem>
                                        </DropdownMenuContent>
                                    </DropdownMenu>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
                )}
                 <div className="flex items-center justify-end space-x-2 py-4">
                    <Button variant="outline" size="sm" onClick={handlePrevPage} disabled={currentPage === 1}>
                        <ChevronLeft className="h-4 w-4 mr-1" /> Previous
                    </Button>
                    <Button variant="outline" size="sm" onClick={handleNextPage} disabled={!nextCursor}>
                        Next <ChevronRight className="h-4 w-4 ml-1" />
                    </Button>
                </div>
            </CardContent>
        </Card>
    );
}
