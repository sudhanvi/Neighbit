'use client';
import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import apiClient from '@/lib/api-client';
import { Skeleton } from '@/components/ui/skeleton';
import { useToast } from '@/hooks/use-toast';

export default function SocietyAdminPage() {
    const [election, setElection] = useState<Record<string, unknown> | null>(null);
    const [loading, setLoading] = useState(true);
    const { toast } = useToast();

    useEffect(() => {
        apiClient.get<Record<string, unknown>>('/api/elections')
            .then(data => setElection(data))
            .catch(err => {
                // It's normal for no election to be found, so we don't show an error toast here.
                console.log(err.message);
            })
            .finally(() => setLoading(false));
    }, []);

    const startElection = async () => {
        try {
            const data = await apiClient.post<Record<string, unknown>, { name: string }>('/api/elections', { name: 'Society Election 2025' });
            setElection(data);
            toast({ title: "Election Started!", description: "Residents can now nominate themselves." });
        } catch (error: any) {
            toast({ title: "Error", description: error.message, variant: "destructive" });
        }
    }

    if (loading) {
        return <Skeleton className="h-48 w-full" />;
    }

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold">Society Administration</h1>
                <p className="text-muted-foreground">View current committee members or participate in elections.</p>
            </div>
            
            {election ? (
                <Card>
                    <CardHeader><CardTitle>Active Election: {(election as any).name}</CardTitle></CardHeader>
                    <CardContent>
                        <p className="mb-4">An election is currently in progress. Cast your vote now!</p>
                        <Button asChild>
                            <Link href={`/society-admin/election?id=${(election as any).id}`}>
                                View Candidates & Vote
                            </Link>
                        </Button>
                    </CardContent>
                </Card>
            ) : (
                <Card className="border-primary">
                    <CardHeader>
                        <CardTitle>No Active Election Found</CardTitle>
                        <CardDescription>
                            Your society does not have an active election. An owner can initiate a new election to select a committee.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Button onClick={startElection}>Initiate New Election</Button>
                    </CardContent>
                </Card>
            )}
        </div>
    );
}
