'use client';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';

// Dummy data for candidates
const candidates = [
    { id: 1, name: 'Mr. Sharma', flat: 'A-101' },
    { id: 2, name: 'Mrs. Gupta', flat: 'B-204' },
    { id: 3, name: 'Mr. Khan', flat: 'C-302' },
];

export default function ElectionPage() {
    return (
        <div className="space-y-6 max-w-4xl mx-auto">
            <div>
                <h1 className="text-3xl font-bold">Society Presidential Election</h1>
                <p className="text-muted-foreground">Cast your vote for the new society president. One vote per flat.</p>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Candidates</CardTitle>
                </CardHeader>
                <CardContent>
                    <RadioGroup defaultValue="1" className="space-y-4">
                        {candidates.map(candidate => (
                             <Card key={candidate.id} className="p-4 flex items-center justify-between">
                                <div className="flex items-center gap-4">
                                     <RadioGroupItem value={candidate.id.toString()} id={`cand-${candidate.id}`} />
                                    <div>
                                        <Label htmlFor={`cand-${candidate.id}`} className="text-lg font-semibold">{candidate.name}</Label>
                                        <p className="text-sm text-muted-foreground">from Flat {candidate.flat}</p>
                                    </div>
                                </div>
                                <Button variant="outline" size="sm">View Profile</Button>
                            </Card>
                        ))}
                    </RadioGroup>
                </CardContent>
                <CardFooter>
                    <Button className="w-full sm:w-auto">Cast Your Vote</Button>
                </CardFooter>
            </Card>
        </div>
    );
}
