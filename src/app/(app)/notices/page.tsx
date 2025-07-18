import { notices } from '@/lib/data';
import { NoticeCard } from '@/components/notices/notice-card';
import { Button } from '@/components/ui/button';
import { PlusCircle } from 'lucide-react';
import Link from 'next/link';

export default function NoticesPage() {
    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold">Notice Board</h1>
                    <p className="text-muted-foreground">All important announcements for residents.</p>
                </div>
                <Button asChild>
                    <Link href="/notices/new">
                        <PlusCircle className="mr-2 h-4 w-4" />
                        Post New Notice
                    </Link>
                </Button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {notices.map((notice) => (
                    <NoticeCard key={notice.id} notice={notice} />
                ))}
            </div>
        </div>
    );
}
