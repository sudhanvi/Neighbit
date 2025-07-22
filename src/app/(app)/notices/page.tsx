'use client';
import { useState, useEffect, useCallback } from 'react';
import { NoticeCard } from '@/components/notices/notice-card';
import { Button } from '@/components/ui/button';
import { PlusCircle, Megaphone } from 'lucide-react';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import { useToast } from '@/hooks/use-toast';
import { Skeleton } from '@/components/ui/skeleton';
import type { Notice } from '@/lib/types';
import { EmptyState } from '@/components/ui/empty-state';

export default function NoticesPage() {
    const [notices, setNotices] = useState<Notice[]>([]);
    const [loading, setLoading] = useState(true);
    const { profile } = useAuth();
    const { toast } = useToast();

    const fetchNotices = useCallback(async () => {
        if (!profile) return;
        setLoading(true);
        try {
            const response = await fetch(`/api/notices?societyName=${encodeURIComponent(profile.societyName)}`);
            if (!response.ok) throw new Error('Failed to fetch notices');
            const data = await response.json();
            setNotices(data);
        } catch (error) {
            toast({ title: "Error", description: "Could not fetch notices.", variant: "destructive" });
        } finally {
            setLoading(false);
        }
    }, [profile, toast]);

    useEffect(() => {
        if(profile) fetchNotices();
    }, [profile, fetchNotices]);

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold">Notice Board</h1>
                    <p className="text-muted-foreground">All important announcements for residents.</p>
                </div>
                {profile?.role === 'admin' && (
                    <Button asChild>
                        <Link href="/notices/new">
                            <PlusCircle className="mr-2 h-4 w-4" />
                            Post New Notice
                        </Link>
                    </Button>
                )}
            </div>
            {loading ? (
                 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <Skeleton className="h-48 rounded-lg" /><Skeleton className="h-48 rounded-lg" /><Skeleton className="h-48 rounded-lg" />
                </div>
            ) : notices.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {notices.map((notice) => (
                        <NoticeCard key={notice.id} notice={notice} />
                    ))}
                </div>
            ) : (
                <EmptyState 
                    Icon={Megaphone}
                    title="No Notices Yet"
                    description="There are no announcements on the notice board right now."
                    action={profile?.role === 'admin' ? { label: "Post the First Notice", href: "/notices/new" } : undefined}
                />
            )}
        </div>
    );
}
