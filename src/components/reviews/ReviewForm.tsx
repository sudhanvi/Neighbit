'use client';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { useToast } from '@/hooks/use-toast';
import apiClient from '@/lib/api-client';
import { useState } from 'react';
import { Star } from 'lucide-react';
import { cn } from '@/lib/utils';

const formSchema = z.object({
  comment: z.string().min(10, "Review must be at least 10 characters.").max(500),
  rating: z.number().min(1).max(5),
});
type ReviewFormValues = z.infer<typeof formSchema>;

export function ReviewForm({ vendorId, onReviewSubmit }: { vendorId: string, onReviewSubmit: () => void }) {
    const { toast } = useToast();
    const form = useForm<ReviewFormValues>({
        resolver: zodResolver(formSchema),
        defaultValues: { rating: 0, comment: '' },
    });

    const onSubmit = async (data: ReviewFormValues) => {
        try {
            await apiClient.post('/api/reviews', { ...data, vendorId });
            toast({ title: "Review Submitted!", description: "Thank you for your feedback." });
            form.reset();
            onReviewSubmit(); // Refresh the parent component
        } catch (error: any) {
            toast({ title: "Error", description: error.message, variant: "destructive" });
        }
    };

    return (
        <Card><CardHeader><CardTitle>Leave a Review</CardTitle><CardDescription>Share your experience with this vendor.</CardDescription></CardHeader>
        <Form {...form}><form onSubmit={form.handleSubmit(onSubmit)}>
            <CardContent className="space-y-4">
                <FormField control={form.control} name="rating" render={({ field }) => (
                    <FormItem><FormLabel>Your Rating</FormLabel><FormControl>
                    <div className="flex items-center gap-1">{[1, 2, 3, 4, 5].map(star => (
                        <Star key={star} className={cn("h-6 w-6 cursor-pointer", field.value >= star ? "text-amber-400 fill-amber-400" : "text-gray-300")}
                            onClick={() => field.onChange(star)} />
                    ))}</div>
                    </FormControl><FormMessage /></FormItem>
                )} />
                <FormField control={form.control} name="comment" render={({ field }) => (
                    <FormItem><FormLabel>Your Comment</FormLabel><FormControl><Textarea placeholder="Tell us about your experience..." {...field} /></FormControl><FormMessage /></FormItem>
                )} />
            </CardContent>
            <CardFooter><Button type="submit" disabled={form.formState.isSubmitting}>Submit Review</Button></CardFooter>
        </form></Form>
        </Card>
    );
}
