'use client';
import { useState, useEffect, useCallback } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Search } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useToast } from '@/hooks/use-toast';
import { Skeleton } from '@/components/ui/skeleton';
import type { Visitor } from '@/lib/types';

export default function VisitorLogPage() {
    const [visitors, setVisitors] = useState<Visitor[]>([]);
    const [loading, setLoading] = useState(true);
    const { profile } = useAuth();
    const { toast } = useToast();

    const fetchVisitors = useCallback(async () => {
        if (!profile?.societyName) return;
        setLoading(true);
        try {
            const response = await fetch(`/api/visitors?societyName=${encodeURIComponent(profile.societyName)}`);
            if (!response.ok) throw new Error('Failed to fetch visitor log');
            const data = await response.json();
            setVisitors(data);
        } catch (error) {
            toast({ title: "Error", description: "Could not load visitor log.", variant: "destructive" });
        } finally {
            setLoading(false);
        }
    }, [profile, toast]);

    useEffect(() => {
        fetchVisitors();
    }, [fetchVisitors]);

    return (
        <div className="space-y-6">
             <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold">Visitor History</h1>
                    <p className="text-muted-foreground">A complete log of all visitors to the society.</p>
                </div>
            </div>
            <Card>
                <CardHeader>
                    <div className="relative w-full max-w-sm">
                        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                        <Input placeholder="Search by visitor name or flat number..." className="pl-8" />
                    </div>
                </CardHeader>
                <CardContent>
                    {loading ? (
                        <div className="space-y-2">
                           {[...Array(5)].map((_, i) => <Skeleton key={i} className="h-10 w-full" />)}
                        </div>
                    ) : (
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Visitor Name</TableHead>
                                    <TableHead>Flat No.</TableHead>
                                    <TableHead>Check-in Time</TableHead>
                                    <TableHead>Status</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {visitors.map((visitor) => (
                                    <TableRow key={visitor.id}>
                                        <TableCell className="font-medium">{visitor.visitorName}</TableCell>
                                        <TableCell>{visitor.flatNumber}</TableCell>
                                        <TableCell>{new Date(visitor.checkInTime).toLocaleString()}</TableCell>
                                        <TableCell>
                                            <Badge variant={visitor.status === 'Inside' || visitor.status === 'Approved' ? 'default' : 'outline'}>
                                                {visitor.status}
                                            </Badge>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    )}
                </CardContent>
            </Card>
        </div>
    );
}
