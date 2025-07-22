'use client';
import { useState, useEffect, useCallback } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { useAuth } from '@/context/AuthContext';
import { useToast } from '@/hooks/use-toast';
import { Skeleton } from '@/components/ui/skeleton';
import type { FinancialPool } from '@/lib/types';
import { PlusCircle } from 'lucide-react';

// This would be a Dialog or a new page in a real app
function CreatePoolForm({ societyName, onPoolCreated }: { societyName: string; onPoolCreated: () => void }) {
    const { user } = useAuth();
    const { toast } = useToast();

    const handleCreatePool = async () => {
        if (!user) return;
        
        // This is a simplified version. A full form would be in a Dialog/Modal.
        const poolName = prompt("Enter new pool name (e.g., Diwali Celebration 2025):");
        if (poolName) {
            try {
                const idToken = await user.getIdToken(true); // Force refresh the token
                const response = await fetch('/api/finance/pools', {
                    method: 'POST',
                    headers: { 
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${idToken}` // Send the token
                    },
                    body: JSON.stringify({ name: poolName, societyName: societyName }),
                });

                if (!response.ok) {
                    const errorData = await response.json();
                    throw new Error(errorData.error || 'Failed to create pool');
                }
                toast({ title: "Pool Created!", description: `${poolName} has been created.` });
                onPoolCreated(); // Callback to refresh the list
            } catch (error: any) {
                toast({ title: "Error", description: error.message, variant: "destructive" });
            }
        }
    };
    
    return (
         <Button onClick={handleCreatePool}>
            <PlusCircle className="mr-2 h-4 w-4" />
            Create New Pool
        </Button>
    )
}


function PoolCard({ pool }: { pool: FinancialPool }) {
    const balance = pool.totalCollected - pool.totalSpent;
    const progress = pool.goalAmount ? (pool.totalCollected / pool.goalAmount) * 100 : 0;

    return (
        <Card>
            <CardHeader><CardTitle>{pool.name}</CardTitle><CardDescription>{pool.description}</CardDescription></CardHeader>
            <CardContent className="space-y-4">
                <div className="space-y-1">
                    <div className="flex justify-between text-sm font-medium"><span>Collected</span><span>?{pool.totalCollected.toLocaleString('en-IN')}</span></div>
                    {pool.goalAmount > 0 && (<Progress value={progress} />)}
                    <div className="flex justify-between text-xs text-muted-foreground"><span>Spent: ?{pool.totalSpent.toLocaleString('en-IN')}</span>{pool.goalAmount > 0 && (<span>Goal: ?{pool.goalAmount.toLocaleString('en-IN')}</span>)}</div>
                </div>
                <div className="p-4 bg-green-50 border border-green-200 rounded-lg text-center"><p className="text-sm text-green-700">Available Balance</p><p className="text-2xl font-bold text-green-800">?{balance.toLocaleString('en-IN')}</p></div>
                <Button className="w-full">View Details & Contribute</Button>
            </CardContent>
        </Card>
    )
}

export default function SocietyFinancesPage() {
    const [pools, setPools] = useState<FinancialPool[]>([]);
    const [loading, setLoading] = useState(true);
    const { profile } = useAuth();
    const { toast } = useToast();

    const fetchPools = useCallback(async () => {
        if (!profile) return;
        setLoading(true);
        try {
            const response = await fetch(`/api/finance/pools?societyName=${encodeURIComponent(profile.societyName)}`);
            if (!response.ok) throw new Error('Failed to fetch financial data');
            const data = await response.json();
            setPools(data);
        } catch (error) {
            toast({ title: "Error", description: "Could not fetch financial data.", variant: "destructive" });
        } finally {
            setLoading(false);
        }
    }, [profile, toast]);

    useEffect(() => {
        if (profile) {
            fetchPools();
        }
    }, [profile, fetchPools]);

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div><h1 className="text-3xl font-bold">Society Finances</h1><p className="text-muted-foreground">Track maintenance, events, and other community funds.</p></div>
                {profile?.role === 'admin' && profile?.societyName && (
                    <CreatePoolForm societyName={profile.societyName} onPoolCreated={fetchPools} />
                )}
            </div>

            {loading ? (
                 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <Skeleton className="h-80 rounded-lg" /><Skeleton className="h-80 rounded-lg" /><Skeleton className="h-80 rounded-lg" />
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {pools.map((pool) => (
                        <PoolCard key={pool.id} pool={pool} />
                    ))}
                </div>
            )}
        </div>
    );
}
