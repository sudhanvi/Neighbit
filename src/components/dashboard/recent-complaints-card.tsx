'use client';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import type { Complaint } from '@/lib/types';
import { useDashboard } from '@/context/DashboardContext';
import { TableSkeleton } from '@/components/ui/TableSkeleton';

const statusVariant: Record<Complaint['status'], 'default' | 'secondary' | 'destructive' | 'outline'> = {
    'Pending': 'destructive', 'In Progress': 'secondary', 'Resolved': 'default', 'Closed': 'outline'
};

export function RecentComplaintsCard() {
    const { recentComplaints, loading } = useDashboard();

    return (
        <Card>
            <CardHeader>
                <CardTitle>Recent Complaints</CardTitle>
                <CardDescription>A real-time look at the latest issues in the society.</CardDescription>
            </CardHeader>
            <CardContent>
                {loading ? (
                    <TableSkeleton rows={3} cells={3} />
                ) : recentComplaints.length > 0 ? (
                    <Table>
                        <TableHeader><TableRow><TableHead>Flat</TableHead><TableHead>Issue</TableHead><TableHead>Status</TableHead></TableRow></TableHeader>
                        <TableBody>
                            {recentComplaints.map((complaint) => (
                                <TableRow key={complaint.id}>
                                    <TableCell>{complaint.flatNumber}</TableCell>
                                    <TableCell>{complaint.title}</TableCell>
                                    <TableCell><Badge variant={statusVariant[complaint.status]}>{complaint.status}</Badge></TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                ) : (
                    <p className="text-sm text-center text-muted-foreground py-4">No recent complaints found.</p>
                )}
            </CardContent>
        </Card>
    );
}
