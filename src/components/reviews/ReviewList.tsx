'use client';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Star } from 'lucide-react';
import type { Review } from '@/lib/types';
import { cn } from '@/lib/utils';

export function ReviewList({ reviews }: { reviews: Review[] }) {
    return (
        <Card>
            <CardHeader><CardTitle>Reviews & Ratings</CardTitle></CardHeader>
            <CardContent className="space-y-6">
                {reviews.length > 0 ? reviews.map(review => (
                    <div key={review.id} className="flex gap-4">
                        <Avatar><AvatarFallback>{review.residentName.charAt(0)}</AvatarFallback></Avatar>
                        <div className="flex-1">
                            <div className="flex justify-between items-center">
                                <p className="font-semibold">{review.residentName}</p>
                                <div className="flex items-center gap-1">{[...Array(5)].map((_, i) => (
                                    <Star key={i} className={cn("h-4 w-4", i < review.rating ? "text-amber-400 fill-amber-400" : "text-gray-300")} />
                                ))}</div>
                            </div>
                            <p className="text-sm text-muted-foreground mt-1">{review.comment}</p>
                        </div>
                    </div>
                )) : <p className="text-sm text-muted-foreground text-center">This vendor has no reviews yet. Be the first!</p>}
            </CardContent>
        </Card>
    );
}
