'use client';
import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useAuth } from '@/context/AuthContext';
import { useToast } from '@/hooks/use-toast';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import apiClient from '@/lib/api-client';
import { Skeleton } from '@/components/ui/skeleton';

const formSchema = z.object({
  fullName: z.string().min(3),
  flatNumber: z.string().min(1),
});

type ProfileFormValues = z.infer<typeof formSchema>;

export default function ProfilePage() {
    const { profile, loading } = useAuth();
    const { toast } = useToast();
    
    const form = useForm<ProfileFormValues>({
        resolver: zodResolver(formSchema),
    });

    useEffect(() => {
        if (profile) {
            form.reset({
                fullName: profile.fullName,
                flatNumber: profile.flatNumber,
            });
        }
    }, [profile, form]);

    const onSubmit = async (data: ProfileFormValues) => {
        if (!profile) return;
        try {
            await apiClient.patch(`/api/profiles/${profile.id}`, data);
            toast({ title: "Profile Updated!", description: "Your changes have been saved." });
        } catch (error: any) {
            toast({ title: "Error", description: error.message, variant: "destructive"});
        }
    };
    
    if (loading || !profile) {
        return <Skeleton className="h-96 max-w-2xl mx-auto" />
    }

    return (
        <div className="max-w-2xl mx-auto">
            <Card>
                <CardHeader><CardTitle>My Profile</CardTitle><CardDescription>Update your personal and society details.</CardDescription></CardHeader>
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)}>
                        <CardContent className="space-y-4">
                            <FormField control={form.control} name="fullName" render={({ field }) => (<FormItem><FormLabel>Full Name</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>)} />
                            <FormField control={form.control} name="flatNumber" render={({ field }) => (<FormItem><FormLabel>Flat / House Number</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>)} />
                            <FormItem><FormLabel>Society</FormLabel><Input value={profile.societyName} disabled /></FormItem>
                        </CardContent>
                        <CardFooter><Button type="submit" disabled={form.formState.isSubmitting}>Save Changes</Button></CardFooter>
                    </form>
                </Form>
            </Card>
        </div>
    );
}
