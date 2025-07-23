'use client';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { useDashboard } from '@/context/DashboardContext';
import { Skeleton } from '@/components/ui/skeleton';

export function NoticesCard() {
    const { recentNotices, loading } = useDashboard();

    return (
        <Card>
            <CardHeader>
                <CardTitle>Notice Board</CardTitle>
                <CardDescription>Latest announcements and updates for the society.</CardDescription>
            </CardHeader>
            <CardContent>
                {loading ? (
                     <div className="space-y-4">
                        <Skeleton className="h-12 w-full" /><Skeleton className="h-12 w-full" /><Skeleton className="h-12 w-full" />
                    </div>
                ) : recentNotices.length > 0 ? (
                    <ul className="space-y-4">
                        {recentNotices.map((notice) => (
                            <li key={notice.id} className="border-l-4 border-primary pl-4">
                                <h4 className="font-semibold">{notice.title}</h4>
                                <p className="text-sm text-muted-foreground">{notice.author} - {new Date(notice.date).toLocaleDateString()}</p>
                            </li>
                        ))}
                    </ul>
                ) : (
                     <p className="text-sm text-center text-muted-foreground py-4">No recent notices found.</p>
                )}
            </CardContent>
        </Card>
    );
}
