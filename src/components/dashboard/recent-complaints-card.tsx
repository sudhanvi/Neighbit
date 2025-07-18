import Link from 'next/link';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { complaints } from '@/lib/data';
import { Badge } from '@/components/ui/badge';
import type { Complaint } from '@/lib/types';
import { ArrowUpRight } from 'lucide-react';

const statusVariant: Record<Complaint['status'], 'default' | 'secondary' | 'destructive' | 'outline'> = {
    'Pending': 'destructive',
    'In Progress': 'secondary',
    'Resolved': 'default',
    'Closed': 'outline'
}

export function RecentComplaintsCard() {
    const recentComplaints = complaints.slice(0, 4);

    return (
        <Card>
            <CardHeader>
                <CardTitle>Recent Complaints</CardTitle>
                <CardDescription>Latest issues reported by residents.</CardDescription>
            </CardHeader>
            <CardContent>
                <ul className="space-y-4">
                    {recentComplaints.map(complaint => (
                        <li key={complaint.id} className="flex items-center justify-between">
                            <div className="flex flex-col">
                                <span className="font-medium">{complaint.title}</span>
                                <span className="text-sm text-muted-foreground">
                                    {complaint.flatNumber} - {complaint.residentName}
                                </span>
                            </div>
                            <Badge variant={statusVariant[complaint.status]}>{complaint.status}</Badge>
                        </li>
                    ))}
                </ul>
            </CardContent>
            <CardFooter>
                 <Button className="w-full" variant="outline" asChild>
                    <Link href="/complaints">
                        View All Complaints <ArrowUpRight className="ml-2 h-4 w-4" />
                    </Link>
                 </Button>
            </CardFooter>
        </Card>
    );
}
