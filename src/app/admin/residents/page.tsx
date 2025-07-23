'use client';
import { useState, useEffect, useCallback } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { useAuth } from '@/context/AuthContext';
import { useToast } from '@/hooks/use-toast';
import { Skeleton } from '@/components/ui/skeleton';
import apiClient from '@/lib/api-client';
import { UserProfile } from '@/lib/types';
import { ManageRoleButton } from '@/components/admin/residents/ManageRoleButton';

export default function ManageResidentsPage() {
    const [residents, setResidents] = useState<UserProfile[]>([]);
    const [loading, setLoading] = useState(true);
    const { profile } = useAuth();
    const { toast } = useToast();

    const fetchResidents = useCallback(async () => {
        if (!profile) return;
        setLoading(true);
        try {
            const data = await apiClient.get<UserProfile[]>(`/api/residents?societyName=${encodeURIComponent(profile.societyName)}`);
            setResidents(data);
        } catch (error: any) {
            toast({ title: "Error", description: error.message, variant: "destructive" });
        } finally {
            setLoading(false);
        }
    }, [profile, toast]);

    useEffect(() => {
        fetchResidents();
    }, [fetchResidents]);

    return (
        <Card>
            <CardHeader>
                <CardTitle>Manage Residents</CardTitle>
                <CardDescription>View all residents and manage their roles within the society.</CardDescription>
            </CardHeader>
            <CardContent>
                 {loading ? (<Skeleton className="h-64 w-full" />) : (
                    <Table>
                        <TableHeader><TableRow><TableHead>Flat</TableHead><TableHead>Name</TableHead><TableHead>Role</TableHead><TableHead>Actions</TableHead></TableRow></TableHeader>
                        <TableBody>
                        {residents.map((res) => (
                            <TableRow key={res.id}>
                                <TableCell>{res.flatNumber}</TableCell>
                                <TableCell>{res.fullName}</TableCell>
                                <TableCell className="capitalize">{res.role}</TableCell>
                                <TableCell><ManageRoleButton user={res} onRoleChange={fetchResidents} /></TableCell>
                            </TableRow>
                        ))}
                        </TableBody>
                    </Table>
                 )}
            </CardContent>
        </Card>
    );
}
