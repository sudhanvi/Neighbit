'use client';
import { useState, useEffect } from 'react';
import { WelcomeCard } from '@/components/dashboard/welcome-card';
import { QuickActionsCard } from '@/components/dashboard/quick-actions-card';
import { RecentComplaintsCard } from '@/components/dashboard/recent-complaints-card';
import { NoticesCard } from '@/components/dashboard/notices-card';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { UserCheck, UserX, Loader2 } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useToast } from '@/hooks/use-toast';
import type { Visitor } from '@/lib/types';
import { getFirestore, collection, query, where, onSnapshot, orderBy } from 'firebase/firestore';
import { app } from '@/lib/firebase/client'; // <-- CORRECTED IMPORT

function VisitorApprovalCard() {
    const { profile } = useAuth();
    const { toast } = useToast();
    const [pendingVisitors, setPendingVisitors] = useState<Visitor[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!profile) return;
        const db = getFirestore(app);
        const visitorsRef = collection(db, "visitors");
        const q = query(
            visitorsRef,
            where("societyName", "==", profile.societyName),
            where("flatNumber", "==", profile.flatNumber),
            where("status", "==", "Pending"),
            orderBy("checkInTime", "desc")
        );

        const unsubscribe = onSnapshot(q, (querySnapshot) => {
            const visitors: Visitor[] = [];
            querySnapshot.forEach((doc) => {
                visitors.push({ id: doc.id, ...doc.data() } as Visitor);
            });
            setPendingVisitors(visitors);
            setLoading(false);
        });
        return () => unsubscribe();
    }, [profile]);

    const handleApproval = async (visitorId: string, action: 'Approved' | 'Denied') => {
        try {
            const response = await fetch(`/api/visitors/${visitorId}`, {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ status: action }),
            });
            if (!response.ok) throw new Error(`Failed to ${action.toLowerCase()} visitor`);
            toast({ title: `Visitor ${action}!`, description: `The security guard has been notified.` });
        } catch (error) {
            toast({ title: "Error", description: `Could not process your request.`, variant: "destructive" });
        }
    };

    if (loading) {
        return <Card className="border-primary h-48 flex items-center justify-center"><Loader2 className="animate-spin" /></Card>
    }

    if (pendingVisitors.length === 0) {
        return null;
    }
    
    const visitor = pendingVisitors[0];

    return (
        <Card className="border-primary animate-in fade-in">
            <CardHeader>
                <CardTitle>Visitor Approval Needed</CardTitle>
                <CardDescription>A visitor is waiting at the gate for your approval.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-2">
                <p className="font-semibold">{visitor.visitorName}</p>
                <p className="text-sm text-muted-foreground">Vehicle: {visitor.vehicleNumber}</p>
            </CardContent>
            <CardFooter className="flex gap-4">
                <Button className="w-full bg-green-600 hover:bg-green-700" onClick={() => handleApproval(visitor.id, 'Approved')}>
                    <UserCheck className="mr-2 h-4 w-4" />
                    Approve Entry
                </Button>
                <Button variant="destructive" className="w-full" onClick={() => handleApproval(visitor.id, 'Denied')}>
                    <UserX className="mr-2 h-4 w-4" />
                    Deny Entry
                </Button>
            </CardFooter>
        </Card>
    )
}

export default function DashboardPage() {
    return (
        <div className="flex flex-col gap-6">
            <VisitorApprovalCard />
            <WelcomeCard />
            <QuickActionsCard />
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <RecentComplaintsCard />
                <NoticesCard />
            </div>
        </div>
    );
}
