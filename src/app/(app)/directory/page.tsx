'use client';
import { useState, useEffect, useCallback } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Search } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useToast } from '@/hooks/use-toast';
import { TableSkeleton } from '@/components/ui/TableSkeleton';
import { UserProfile } from '@/lib/types';

export default function DirectoryPage() {
    const [residents, setResidents] = useState<UserProfile[]>([]);
    const [loading, setLoading] = useState(true);
    const { profile } = useAuth();
    const { toast } = useToast();

    const fetchResidents = useCallback(async () => { 
        if (!profile) return;
        try {
            const response = await fetch(`/api/residents?societyName=${encodeURIComponent(profile.societyName)}`);
            if (!response.ok) throw new Error('Failed to fetch directory');
            const data = await response.json();
            setResidents(data);
        } catch (error) {
            toast({ title: "Error", description: "Could not load directory.", variant: "destructive" });
        } finally {
            setLoading(false);
        }
     }, [profile, toast]);
     
    useEffect(() => { if(profile) fetchResidents() }, [profile, fetchResidents]);

    return (
        <div className="space-y-6">
            <div><h1 className="text-3xl font-bold">Community Directory</h1><p className="text-muted-foreground">Find residents in your society.</p></div>
            <Card>
                <CardHeader><div className="relative w-full max-w-sm"><Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" /><Input placeholder="Search..." className="pl-8" /></div></CardHeader>
                <CardContent>
                    {loading ? (
                        <TableSkeleton rows={8} cells={4} />
                    ) : (
                        <Table>
                            <TableHeader><TableRow><TableHead>Flat Number</TableHead><TableHead>Resident Name</TableHead><TableHead>Role</TableHead><TableHead>Type</TableHead></TableRow></TableHeader>
                            <TableBody>
                                {residents.map((resident) => (
                                    <TableRow key={resident.id}>
                                        <TableCell className="font-medium">{resident.flatNumber}</TableCell>
                                        <TableCell>{resident.fullName}</TableCell>
                                        <TableCell>{resident.role === 'admin' && <Badge>Admin</Badge>}</TableCell>
                                        <TableCell><Badge variant="outline" className="capitalize">{resident.residencyType}</Badge></TableCell>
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
