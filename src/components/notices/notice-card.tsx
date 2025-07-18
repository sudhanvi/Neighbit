import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import type { Notice } from '@/lib/types';
import { Calendar, User } from 'lucide-react';

type NoticeCardProps = {
    notice: Notice;
};

export function NoticeCard({ notice }: NoticeCardProps) {
    return (
        <Card>
            <CardHeader>
                <CardTitle>{notice.title}</CardTitle>
                <div className="flex items-center gap-4 text-sm text-muted-foreground pt-2">
                    <div className="flex items-center gap-1.5">
                        <Calendar className="h-4 w-4" />
                        <span>{new Date(notice.date).toLocaleDateString()}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                        <User className="h-4 w-4" />
                        <span>{notice.author}</span>
                    </div>
                </div>
            </CardHeader>
            <CardContent>
                <p className="text-card-foreground/90">{notice.content}</p>
            </CardContent>
        </Card>
    );
}
