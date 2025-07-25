'use client';
import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useAuth } from '@/context/AuthContext';
import { useToast } from '@/hooks/use-toast';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import apiClient from '@/lib/api-client';
import { Skeleton } from '@/components/ui/skeleton';

// This schema is for UPDATING the profile, so only a subset of fields are needed
const formSchema = z.object({
  fullName: z.string().min(3, "Full name must be at least 3 characters."),
  flatNumber: z.string().min(1, "Flat number is required."),
});

type ProfileFormValues = z.infer<typeof formSchema>;

export default function ProfilePage() {
    const { profile, loading: authLoading } = useAuth();
    const { toast } = useToast();
    
    const form = useForm<ProfileFormValues>({
        resolver: zodResolver(formSchema),
        // IMPORTANT: Start with defined default values
        defaultValues: {
            fullName: '',
            flatNumber: '',
        },
    });

    // This effect runs when the profile data loads and safely populates the form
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
            toast({ title: "Profile Updated!", description: "Your changes have been saved successfully." });
        } catch (error: any) {
            toast({ title: "Error", description: error.message, variant: "destructive"});
        }
    };
    
    if (authLoading || !profile) {
        return (
            <div className="max-w-2xl mx-auto">
                <Card>
                    <CardHeader><Skeleton className="h-8 w-1/2" /></CardHeader>
                    <CardContent className="space-y-4">
                        <Skeleton className="h-10 w-full" />
                        <Skeleton className="h-10 w-full" />
                        <Skeleton className="h-10 w-full" />
                    </CardContent>
                </Card>
            </div>
        )
    }

    return (
        <div className="max-w-2xl mx-auto">
            <Card>
                <CardHeader>
                    <CardTitle>My Profile</CardTitle>
                    <CardDescription>Update your personal and society details.</CardDescription>
                </CardHeader>
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                        <CardContent className="space-y-4">
                            <FormField control={form.control} name="fullName" render={({ field }) => (
                                <FormItem><FormLabel>Full Name</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                            )} />
                            <FormField control={form.control} name="flatNumber" render={({ field }) => (
                                <FormItem><FormLabel>Flat / House Number</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                            )} />
                            <div className="grid gap-2">
                                <Label>Society</Label>
                                <Input value={profile.societyName} disabled />
                            </div>
                        </CardContent>
                        <CardFooter>
                            <Button type="submit" disabled={form.formState.isSubmitting}>Save Changes</Button>
                        </CardFooter>
                    </form>
                </Form>
            </Card>
        </div>
    );
}
