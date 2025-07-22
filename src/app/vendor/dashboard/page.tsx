'use client';
import { useState, useEffect, useCallback } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { useToast } from '@/hooks/use-toast';
import { DollarSign, Package, ShoppingCart } from 'lucide-react';
import { useVendor } from '@/context/VendorContext';

interface EarningsData {
    totalRevenue: number;
    totalSales: number;
    pendingPayout: number;
}

export default function VendorDashboardPage() {
    const { listings, loading: listingsLoading } = useVendor();
    const [earnings, setEarnings] = useState<EarningsData | null>(null);
    const [earningsLoading, setEarningsLoading] = useState(true);
    const { toast } = useToast();

    const fetchEarnings = useCallback(async () => {
        setEarningsLoading(true);
        try {
            const response = await fetch('/api/earnings');
            if (!response.ok) throw new Error('Failed to fetch earnings');
            const data = await response.json();
            setEarnings(data);
        } catch (error) {
            toast({ title: "Error", description: "Could not load earnings data.", variant: "destructive" });
        } finally {
            setEarningsLoading(false);
        }
    }, [toast]);

    useEffect(() => {
        fetchEarnings();
    }, [fetchEarnings]);

    const loading = listingsLoading || earningsLoading;

    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold">Dashboard</h1>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2"><CardTitle className="text-sm font-medium">Total Revenue</CardTitle><DollarSign className="h-4 w-4 text-muted-foreground" /></CardHeader>
                    <CardContent>{loading ? <Skeleton className="h-8 w-1/2" /> : <div className="text-2xl font-bold">?{earnings?.totalRevenue.toLocaleString('en-IN')}</div>}</CardContent>
                </Card>
                 <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2"><CardTitle className="text-sm font-medium">Total Sales</CardTitle><ShoppingCart className="h-4 w-4 text-muted-foreground" /></CardHeader>
                    <CardContent>{loading ? <Skeleton className="h-8 w-1/2" /> : <div className="text-2xl font-bold">+{earnings?.totalSales}</div>}</CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2"><CardTitle className="text-sm font-medium">Active Listings</CardTitle><Package className="h-4 w-4 text-muted-foreground" /></CardHeader>
                    <CardContent>{loading ? <Skeleton className="h-8 w-1/2" /> : <div className="text-2xl font-bold">{listings.length}</div>}</CardContent>
                </Card>
            </div>
             <Card>
                <CardHeader><CardTitle>Recent Activity</CardTitle></CardHeader>
                <CardContent>{loading ? <Skeleton className="h-40 w-full" /> : <p>Your recent sales and new listings will appear here.</p>}</CardContent>
            </Card>
        </div>
    );
}
