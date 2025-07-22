'use client';
import { useState, useEffect, useCallback } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Skeleton } from '@/components/ui/skeleton';
import { useToast } from '@/hooks/use-toast';
import { Badge } from '@/components/ui/badge';

interface Transaction {
    id: string; date: string; listingName: string; amount: number; status: string;
}
interface EarningsData {
    totalRevenue: number; totalSales: number; pendingPayout: number; transactions: Transaction[];
}

export default function VendorEarningsPage() {
    const [data, setData] = useState<EarningsData | null>(null);
    const [loading, setLoading] = useState(true);
    const { toast } = useToast();

    const fetchEarnings = useCallback(async () => {
        setLoading(true);
        try {
            const response = await fetch('/api/earnings');
            if (!response.ok) throw new Error('Failed to fetch earnings');
            const earningsData = await response.json();
            setData(earningsData);
        } catch (error) {
            toast({ title: "Error", description: "Could not load earnings data.", variant: "destructive" });
        } finally {
            setLoading(false);
        }
    }, [toast]);

    useEffect(() => {
        fetchEarnings();
    }, [fetchEarnings]);
    
    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold">Earnings</h1>
            <div className="grid gap-4 md:grid-cols-3">
                <Card><CardHeader><CardTitle>Total Revenue</CardTitle></CardHeader><CardContent>{loading ? <Skeleton className="h-8 w-2/3" /> : <p className="text-2xl font-bold">?{data?.totalRevenue.toLocaleString('en-IN')}</p>}</CardContent></Card>
                <Card><CardHeader><CardTitle>Pending Payout</CardTitle></CardHeader><CardContent>{loading ? <Skeleton className="h-8 w-2/3" /> : <p className="text-2xl font-bold">?{data?.pendingPayout.toLocaleString('en-IN')}</p>}</CardContent></Card>
                <Card><CardHeader><CardTitle>Total Sales</CardTitle></CardHeader><CardContent>{loading ? <Skeleton className="h-8 w-2/3" /> : <p className="text-2xl font-bold">{data?.totalSales}</p>}</CardContent></Card>
            </div>
            <Card>
                <CardHeader><CardTitle>Transaction History</CardTitle><CardDescription>A log of all your sales.</CardDescription></CardHeader>
                <CardContent>
                {loading ? <Skeleton className="h-64 w-full" /> : (
                    <Table>
                        <TableHeader><TableRow><TableHead>Date</TableHead><TableHead>Listing</TableHead><TableHead>Amount</TableHead><TableHead>Status</TableHead></TableRow></TableHeader>
                        <TableBody>
                        {data?.transactions.map(txn => (
                            <TableRow key={txn.id}>
                                <TableCell>{new Date(txn.date).toLocaleDateString()}</TableCell>
                                <TableCell>{txn.listingName}</TableCell>
                                <TableCell>?{txn.amount.toLocaleString('en-IN')}</TableCell>
                                <TableCell><Badge>{txn.status}</Badge></TableCell>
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
