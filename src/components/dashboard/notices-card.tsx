import Link from 'next/link';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { notices } from '@/lib/data';
import { ArrowUpRight, Megaphone } from 'lucide-react';

export function NoticesCard() {
    const latestNotices = notices.slice(0, 3);
    return (
        <Card>
            <CardHeader>
                <CardTitle>Notice Board</CardTitle>
                <CardDescription>Important updates and announcements.</CardDescription>
            </CardHeader>
            <CardContent>
                <ul className="space-y-4">
                    {latestNotices.map(notice => (
                        <li key={notice.id} className="flex items-start gap-4">
                            <div className="bg-muted rounded-full p-2">
                                <Megaphone className="h-4 w-4 text-muted-foreground" />
                            </div>
                            <div>
                                <p className="font-medium">{notice.title}</p>
                                <p className="text-sm text-muted-foreground">
                                    Posted on {new Date(notice.date).toLocaleDateString()} by {notice.author}
                                </p>
                            </div>
                        </li>
                    ))}
                </ul>
            </CardContent>
             <CardFooter>
                 <Button className="w-full" variant="outline" asChild>
                    <Link href="/notices">
                        View All Notices <ArrowUpRight className="ml-2 h-4 w-4" />
                    </Link>
                 </Button>
            </CardFooter>
        </Card>
    );
}
