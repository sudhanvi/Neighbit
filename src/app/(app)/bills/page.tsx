'use client';
import { useState, useEffect, useCallback } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import { Skeleton } from '@/components/ui/skeleton';
import apiClient from '@/lib/api-client';
import type { Bill } from '@/lib/types';

export default function PayBillsPage() {
    const [bills, setBills] = useState<Bill[]>([]);
    const [loading, setLoading] = useState(true);
    const { toast } = useToast();

    const fetchBills = useCallback(async () => {
        setLoading(true);
        try {
            const data = await apiClient.get<Bill[]>('/api/bills');
            setBills(data);
        } catch (error: any) {
            toast({ title: "Error", description: error.message, variant: "destructive" });
        } finally {
            setLoading(false);
        }
    }, [toast]);

    useEffect(() => {
        fetchBills();
    }, [fetchBills]);

    return (
        <Card>
            <CardHeader>
                <CardTitle>Bill Payments</CardTitle>
                <CardDescription>View and pay your society maintenance and other bills.</CardDescription>
            </CardHeader>
            <CardContent>
                {loading ? <Skeleton className="h-64 w-full" /> : (
                <Table>
                    <TableHeader><TableRow><TableHead>Bill</TableHead><TableHead>Due Date</TableHead><TableHead>Amount</TableHead><TableHead>Status</TableHead><TableHead>Action</TableHead></TableRow></TableHeader>
                    <TableBody>
                        {bills.map(bill => (
                            <TableRow key={bill.id}>
                                <TableCell>{bill.title}</TableCell>
                                <TableCell>{new Date(bill.dueDate).toLocaleDateString()}</TableCell>
                                <TableCell>?{bill.amount.toLocaleString('en-IN')}</TableCell>
                                <TableCell><Badge variant={bill.status === 'Paid' ? 'default' : 'destructive'}>{bill.status}</Badge></TableCell>
                                <TableCell>
                                    <Button size="sm" disabled={bill.status === 'Paid'}>Pay Now</Button>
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
