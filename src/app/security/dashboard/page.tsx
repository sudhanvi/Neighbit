'use client';
import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { getFirestore, collection, query, where, onSnapshot, orderBy } from 'firebase/firestore';
import { app } from '@/lib/firebase/client';
import type { Visitor } from '@/lib/types';
import apiClient from '@/lib/api-client';

const SOCIETY_NAME = "Serene Gardens"; // This would come from the guard's profile

export default function SecurityDashboardPage() {
    const { toast } = useToast();
    const [loading, setLoading] = useState(false);
    const [visitorName, setVisitorName] = useState('');
    const [flatNumber, setFlatNumber] = useState('');
    const [vehicleNumber, setVehicleNumber] = useState('');
    const [liveVisitors, setLiveVisitors] = useState<Visitor[]>([]);
    const [isLogLoading, setIsLogLoading] = useState(true);

    useEffect(() => {
        const db = getFirestore(app);
        const visitorsRef = collection(db, "visitors");
        const q = query(
            visitorsRef,
            where("societyName", "==", SOCIETY_NAME),
            where("status", "in", ["Pending", "Approved"]),
            orderBy("checkInTime", "desc")
        );

        const unsubscribe = onSnapshot(q, (querySnapshot) => {
            const visitors: Visitor[] = [];
            querySnapshot.forEach((doc) => {
                visitors.push({ id: doc.id, ...doc.data() } as Visitor);
            });
            setLiveVisitors(visitors);
            setIsLogLoading(false);
        }, (error) => {
            console.error("Error listening for live visitors:", error);
            setIsLogLoading(false);
        });

        return () => unsubscribe();
    }, []);

    const handleCheckOut = async (visitorId: string) => {
        try {
            await apiClient.patch(`/api/visitors/${visitorId}`, { status: 'Checked-out' });
            toast({ title: "Visitor Checked Out", description: "The log has been updated." });
        } catch (error: any) {
             toast({ title: "Error", description: error.message || `Could not check out visitor.`, variant: "destructive" });
        }
    };
    
    const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        setLoading(true);
        try {
            await apiClient.post('/api/visitors', { visitorName, flatNumber, vehicleNumber, societyName: SOCIETY_NAME });
            toast({ title: "Notification Sent!", description: `Resident of ${flatNumber} has been notified.` });
            setVisitorName(''); setFlatNumber(''); setVehicleNumber('');
        } catch (error: any) {
            toast({ title: "Error", description: error.message || "Could not process check-in.", variant: "destructive" });
        } finally {
            setLoading(false);
        }
    };

    const statusVariant: Record<string, 'default' | 'secondary' | 'destructive'> = {
        'Pending': 'secondary',
        'Approved': 'default',
        'Denied': 'destructive'
    };

    return (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-1">
                <form onSubmit={handleSubmit}>
                    <Card><CardHeader><CardTitle>Visitor Check-in</CardTitle><CardDescription>Enter details for a new visitor.</CardDescription></CardHeader>
                    <CardContent className="space-y-4">
                        <div className="grid gap-2"><Label htmlFor="visitor-name">Visitor Name</Label><Input id="visitor-name" value={visitorName} onChange={(e) => setVisitorName(e.target.value)} required /></div>
                        <div className="grid gap-2"><Label htmlFor="flat-number">Visiting Flat No.</Label><Input id="flat-number" value={flatNumber} onChange={(e) => setFlatNumber(e.target.value)} required /></div>
                        <div className="grid gap-2"><Label htmlFor="vehicle-number">Vehicle Number (Optional)</Label><Input id="vehicle-number" value={vehicleNumber} onChange={(e) => setVehicleNumber(e.target.value)} /></div>
                    </CardContent>
                    <CardFooter><Button type="submit" className="w-full" disabled={loading}>{loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}Notify Resident & Check-in</Button></CardFooter>
                    </Card>
                </form>
            </div>
            <div className="lg:col-span-2">
                <Card>
                    <CardHeader><CardTitle>Live Visitor Log</CardTitle><CardDescription>Visitors awaiting approval or currently inside.</CardDescription></CardHeader>
                    <CardContent>
                        {isLogLoading ? <div className="flex justify-center items-center h-40"><Loader2 className="animate-spin" /></div> : (
                        <Table>
                            <TableHeader><TableRow><TableHead>Visitor</TableHead><TableHead>Flat</TableHead><TableHead>Status</TableHead><TableHead>Action</TableHead></TableRow></TableHeader>
                            <TableBody>
                                {liveVisitors.map((v) => (
                                    <TableRow key={v.id}>
                                        <TableCell>{v.visitorName}</TableCell>
                                        <TableCell>{v.flatNumber}</TableCell>
                                        <TableCell><Badge variant={statusVariant[v.status]}>{v.status}</Badge></TableCell>
                                        <TableCell><Button variant="outline" size="sm" onClick={() => handleCheckOut(v.id)} disabled={v.status !== 'Approved'}>Check-out</Button></TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                        )}
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
