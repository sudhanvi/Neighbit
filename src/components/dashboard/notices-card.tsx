'use client';
import { useState, useEffect, useCallback } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import type { Notice } from '@/lib/types';
import { useAuth } from '@/context/AuthContext';
import { Skeleton } from '@/components/ui/skeleton';

export function NoticesCard() {
    const [notices, setNotices] = useState<Notice[]>([]);
    const [loading, setLoading] = useState(true);
    const { profile } = useAuth();

    const fetchNotices = useCallback(async () => {
        if (!profile?.societyName) return;
        setLoading(true);
        try {
            const response = await fetch(`/api/notices?societyName=${encodeURIComponent(profile.societyName)}`);
            if (!response.ok) throw new Error('Failed to fetch notices');
            const data = await response.json();
            // Show only the 3 most recent notices
            setNotices(data.slice(0, 3));
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    }, [profile]);

    useEffect(() => {
        fetchNotices();
    }, [fetchNotices]);

    return (
        <Card>
            <CardHeader>
                <CardTitle>Notice Board</CardTitle>
                <CardDescription>Latest announcements and updates for the society.</CardDescription>
            </CardHeader>
            <CardContent>
                {loading ? (
                     <div className="space-y-4">
                        <Skeleton className="h-12 w-full" />
                        <Skeleton className="h-12 w-full" />
                        <Skeleton className="h-12 w-full" />
                    </div>
                ) : (
                    <ul className="space-y-4">
                        {notices.map((notice) => (
                            <li key={notice.id} className="border-l-4 border-primary pl-4">
                                <h4 className="font-semibold">{notice.title}</h4>
                                <p className="text-sm text-muted-foreground">
                                    {notice.author} - {new Date(notice.date).toLocaleDateString()}
                                </p>
                            </li>
                        ))}
                    </ul>
                )}
            </CardContent>
        </Card>
    );
}
