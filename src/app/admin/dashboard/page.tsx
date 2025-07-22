'use client';
import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { useToast } from '@/hooks/use-toast';
import { ComplaintStatusChart } from '@/components/admin/ComplaintStatusChart';
import { DollarSign, Wrench } from 'lucide-react';

interface AnalyticsData {
    complaintStats: { total: number; pending: number; inProgress: number; resolved: number; };
    financialSummary: { maintenancePool: { collected: number; spent: number; }, eventPool: { collected: number; spent: number; } };
    complaintsByCategory: { category: string; count: number; }[];
}

export default function AdminDashboardPage() {
    const [data, setData] = useState<AnalyticsData | null>(null);
    const [loading, setLoading] = useState(true);
    const { toast } = useToast();

    useEffect(() => {
        const fetchAnalytics = async () => {
            try {
                const response = await fetch('/api/analytics');
                if (!response.ok) throw new Error('Failed to fetch analytics');
                const analyticsData = await response.json();
                setData(analyticsData);
            } catch (error) {
                toast({ title: "Error", description: "Could not load analytics data.", variant: "destructive" });
            } finally {
                setLoading(false);
            }
        };
        fetchAnalytics();
    }, [toast]);

    if (loading) {
        return (
            <div className="space-y-6">
                 <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                    <Skeleton className="h-32" />
                    <Skeleton className="h-32" />
                    <Skeleton className="h-32" />
                    <Skeleton className="h-32" />
                </div>
                <Skeleton className="h-[420px]" />
            </div>
        )
    }

    if (!data) {
        return <p>Could not load dashboard.</p>
    }
    
    const complaintChartData = [
        { name: 'Pending', total: data.complaintStats.pending },
        { name: 'In Progress', total: data.complaintStats.inProgress },
        { name: 'Resolved', total: data.complaintStats.resolved },
    ];

    return (
        <div className="space-y-6">
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2"><CardTitle className="text-sm font-medium">Total Complaints</CardTitle><Wrench className="h-4 w-4 text-muted-foreground" /></CardHeader>
                    <CardContent><div className="text-2xl font-bold">{data.complaintStats.total}</div></CardContent>
                </Card>
                 <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2"><CardTitle className="text-sm font-medium">Pending Complaints</CardTitle><Wrench className="h-4 w-4 text-muted-foreground" /></CardHeader>
                    <CardContent><div className="text-2xl font-bold text-destructive">{data.complaintStats.pending}</div></CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2"><CardTitle className="text-sm font-medium">Maintenance Pool</CardTitle><DollarSign className="h-4 w-4 text-muted-foreground" /></CardHeader>
                    <CardContent><div className="text-2xl font-bold">?{(data.financialSummary.maintenancePool.collected - data.financialSummary.maintenancePool.spent).toLocaleString('en-IN')}</div></CardContent>
                </Card>
                 <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2"><CardTitle className="text-sm font-medium">Event Pool</CardTitle><DollarSign className="h-4 w-4 text-muted-foreground" /></CardHeader>
                    <CardContent><div className="text-2xl font-bold">?{(data.financialSummary.eventPool.collected - data.financialSummary.eventPool.spent).toLocaleString('en-IN')}</div></CardContent>
                </Card>
            </div>
            <div>
                <ComplaintStatusChart data={complaintChartData} />
            </div>
        </div>
    );
}
