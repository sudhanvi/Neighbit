'use client';
import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

// This would eventually come from the security guard's own profile
const SOCIETY_NAME = "Serene Gardens"; 

export default function SecurityDashboardPage() {
    const { toast } = useToast();
    const [loading, setLoading] = useState(false);
    const [visitorName, setVisitorName] = useState('');
    const [flatNumber, setFlatNumber] = useState('');
    const [vehicleNumber, setVehicleNumber] = useState('');

    const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        setLoading(true);

        try {
            const response = await fetch('/api/visitors', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ visitorName, flatNumber, vehicleNumber, societyName: SOCIETY_NAME }),
            });

            if (!response.ok) throw new Error('Failed to check-in visitor');

            toast({ title: "Notification Sent!", description: `Resident of ${flatNumber} has been notified.` });
            // Clear the form
            setVisitorName('');
            setFlatNumber('');
            setVehicleNumber('');
            // Here you would also refetch the live visitor list
        } catch (error) {
            toast({ title: "Error", description: "Could not process check-in.", variant: "destructive" });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-1">
                <form onSubmit={handleSubmit}>
                    <Card>
                        <CardHeader>
                            <CardTitle>Visitor Check-in</CardTitle>
                            <CardDescription>Enter details for a new visitor.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="grid gap-2">
                                <Label htmlFor="visitor-name">Visitor Name</Label>
                                <Input id="visitor-name" value={visitorName} onChange={(e) => setVisitorName(e.target.value)} placeholder="e.g., Anjali Sharma" required />
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="flat-number">Visiting Flat No.</Label>
                                <Input id="flat-number" value={flatNumber} onChange={(e) => setFlatNumber(e.target.value)} placeholder="e.g., B-102" required />
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="vehicle-number">Vehicle Number (Optional)</Label>
                                <Input id="vehicle-number" value={vehicleNumber} onChange={(e) => setVehicleNumber(e.target.value)} placeholder="e.g., TS09AB1234" />
                            </div>
                        </CardContent>
                        <CardFooter>
                            <Button type="submit" className="w-full" disabled={loading}>
                                {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                                Notify Resident & Check-in
                            </Button>
                        </CardFooter>
                    </Card>
                </form>
            </div>
            <div className="lg:col-span-2">
                <Card>
                    <CardHeader>
                       <CardTitle>Live Visitor Log</CardTitle>
                       <CardDescription>Visitors currently inside the society.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        {/* This table would be populated by a real-time listener in a full app */}
                        <p className="text-muted-foreground">Live visitor data will appear here.</p>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
