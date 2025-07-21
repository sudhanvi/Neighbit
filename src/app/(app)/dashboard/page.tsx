import { WelcomeCard } from '@/components/dashboard/welcome-card';
import { QuickActionsCard } from '@/components/dashboard/quick-actions-card';
import { RecentComplaintsCard } from '@/components/dashboard/recent-complaints-card';
import { NoticesCard } from '@/components/dashboard/notices-card';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { UserCheck, UserX } from 'lucide-react';

// Dummy data for a pending visitor request
const pendingVisitor = {
    id: 1, name: 'Anjali Sharma', vehicle: 'N/A'
};

function VisitorApprovalCard() {
    // In a real app, this component would fetch real-time pending visitor requests
    if (!pendingVisitor) return null;

    return (
        <Card className="border-primary">
            <CardHeader>
                <CardTitle>Visitor Approval Needed</CardTitle>
                <CardDescription>A visitor is waiting at the gate for your approval.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-2">
                <p className="font-semibold">{pendingVisitor.name}</p>
                <p className="text-sm text-muted-foreground">Vehicle: {pendingVisitor.vehicle}</p>
            </CardContent>
            <CardFooter className="flex gap-4">
                <Button className="w-full bg-green-600 hover:bg-green-700">
                    <UserCheck className="mr-2 h-4 w-4" />
                    Approve Entry
                </Button>
                <Button variant="destructive" className="w-full">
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
