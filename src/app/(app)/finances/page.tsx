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
import apiClient from '@/lib/api-client';

function CreatePoolForm({ societyName, onPoolCreated }: { societyName: string; onPoolCreated: () => void }) {
    const { toast } = useToast();

    const handleCreatePool = async () => {
        const poolName = prompt("Enter new pool name (e.g., Diwali Celebration 2025):");
        if (poolName) {
             try {
                await apiClient.post('/api/finance/pools', { name: poolName, societyName: societyName });
                toast({ title: "Pool Created!", description: `${poolName} has been created.` });
                onPoolCreated();
            } catch (error: any) {
                toast({ title: "Error", description: error.message, variant: "destructive" });
            }
        }
    };
    
    return (<Button onClick={handleCreatePool}><PlusCircle className="mr-2 h-4 w-4" />Create New Pool</Button>)
}

function PoolCard({ pool }: { pool: FinancialPool }) { /* ... PoolCard component ... */ }

export default function SocietyFinancesPage() {
    const [pools, setPools] = useState<FinancialPool[]>([]);
    const [loading, setLoading] = useState(true);
    const { profile } = useAuth();
    const { toast } = useToast();

    const fetchPools = useCallback(async () => {
        if (!profile) return;
        setLoading(true);
        try {
            const data = await apiClient.get<FinancialPool[]>(`/api/finance/pools?societyName=${encodeURIComponent(profile.societyName)}`);
            setPools(data);
        } catch (error: any) {
            toast({ title: "Error", description: error.message, variant: "destructive" });
        } finally {
            setLoading(false);
        }
    }, [profile, toast]);

    useEffect(() => { if (profile) { fetchPools(); } }, [profile, fetchPools]);

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div><h1 className="text-3xl font-bold">Society Finances</h1><p className="text-muted-foreground">Track community funds.</p></div>
                {profile?.role === 'admin' && profile?.societyName && (
                    <CreatePoolForm societyName={profile.societyName} onPoolCreated={fetchPools} />
                )}
            </div>
            {loading ? ( <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"><Skeleton className="h-80" /><Skeleton className="h-80" /><Skeleton className="h-80" /></div> ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {pools.map((pool) => ( <PoolCard key={pool.id} pool={pool} /> ))}
                </div>
            )}
        </div>
    );
}
