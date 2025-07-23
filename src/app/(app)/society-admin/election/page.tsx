'use client';
import { useState, useEffect, useCallback } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { useSearchParams } from 'next/navigation';
import { useToast } from '@/hooks/use-toast';
import apiClient from '@/lib/api-client';
import { Skeleton } from '@/components/ui/skeleton';

interface Candidate { id: string; name: string; flatNumber: string; }

export default function ElectionPage() {
    const searchParams = useSearchParams();
    const electionId = searchParams.get('id');
    const { toast } = useToast();
    const [candidates, setCandidates] = useState<Candidate[]>([]);
    const [selectedCandidate, setSelectedCandidate] = useState<string | null>(null);
    const [loading, setLoading] = useState(true);

    const fetchCandidates = useCallback(async () => {
        if (!electionId) return;
        setLoading(true);
        try {
            const data = await apiClient.get<Candidate[]>(`/api/elections/candidates?electionId=${electionId}`);
            setCandidates(data);
        } catch (error: any) {
            toast({ title: "Error", description: "Could not load candidates.", variant: "destructive" });
        } finally {
            setLoading(false);
        }
    }, [electionId, toast]);

    useEffect(() => {
        fetchCandidates();
    }, [fetchCandidates]);
    
    const handleVote = async () => { /* ... */ };
    const handleNominate = async () => {
        if (!electionId) return;
        try {
            await apiClient.post('/api/elections/nominate', { electionId });
            toast({ title: "Nomination Successful!", description: "You are now listed as a candidate." });
            fetchCandidates(); // Refresh the list
        } catch (error: any) {
            toast({ title: "Error", description: error.message, variant: "destructive" });
        }
    };

    return (
        <div className="space-y-6 max-w-4xl mx-auto">
            <div><h1 className="text-3xl font-bold">Society Election</h1><p className="text-muted-foreground">Cast your vote or nominate yourself as a candidate.</p></div>
            <Card>
                <CardHeader><CardTitle>Candidates</CardTitle></CardHeader>
                <CardContent>
                    {loading ? <Skeleton className="h-48 w-full" /> : (
                    <RadioGroup onValueChange={setSelectedCandidate} className="space-y-4">
                        {candidates.map(candidate => (
                             <Card key={candidate.id} className="p-4 flex items-center justify-between">
                                <div className="flex items-center gap-4">
                                     <RadioGroupItem value={candidate.id} id={candidate.id} />
                                    <div><Label htmlFor={candidate.id} className="text-lg font-semibold">{candidate.name}</Label><p className="text-sm text-muted-foreground">from Flat {candidate.flatNumber}</p></div>
                                </div>
                            </Card>
                        ))}
                    </RadioGroup>
                    )}
                </CardContent>
                <CardFooter className="flex justify-between items-center">
                    <Button onClick={handleVote} disabled={!selectedCandidate}>Cast Your Vote</Button>
                    <Button variant="outline" onClick={handleNominate}>Nominate Myself</Button>
                </CardFooter>
            </Card>
        </div>
    );
}
