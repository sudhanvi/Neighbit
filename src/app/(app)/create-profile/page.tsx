'use client';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useAuth } from '@/context/AuthContext';
import { useToast } from '@/hooks/use-toast';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Separator } from '@/components/ui/separator';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import apiClient from '@/lib/api-client';
import { useEffect } from 'react';
import { createProfileSchema } from '@/lib/schemas';
import type { z } from 'zod';

type ProfileFormValues = z.infer<typeof createProfileSchema>;

export default function CreateProfilePage() {
    const { user } = useAuth();
    const router = useRouter();
    const { toast } = useToast();
    
    const form = useForm<ProfileFormValues>({
        resolver: zodResolver(createProfileSchema),
        defaultValues: {
            userId: user?.uid || '',
            fullName: user?.displayName || '',
            societyName: '', address: '', city: '', state: '', pincode: '',
            flatNumber: '', residencyType: 'owner',
        },
    });

    useEffect(() => {
        if (user) {
            form.setValue('userId', user.uid);
            if (user.displayName) form.setValue('fullName', user.displayName);
        }
    }, [user, form]);

    const onSubmit = async (data: ProfileFormValues) => {
        try {
            await apiClient.post('/api/profiles', data);
            toast({ title: "Profile Created!", description: "Welcome! Redirecting you to the dashboard..." });
            router.refresh(); // Crucial step to force re-evaluation of layouts
            router.push('/dashboard');
        } catch (error: any) {
            toast({ title: "Error", description: error.message || "Could not create your profile.", variant: "destructive"});
        }
    };

    return (
        <div className="flex items-center justify-center min-h-screen p-4 bg-muted/40">
            <Card className="w-full max-w-lg">
                <CardHeader><CardTitle>Create Your Profile</CardTitle><CardDescription>A few more details to get you started.</CardDescription></CardHeader>
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                        <CardContent className="space-y-4">
                             <FormField control={form.control} name="fullName" render={({ field }) => (<FormItem><FormLabel>Full Name</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>)} />
                             <Separator/>
                             <FormField control={form.control} name="societyName" render={({ field }) => (<FormItem><FormLabel>Society Name</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>)} />
                             <FormField control={form.control} name="address" render={({ field }) => (<FormItem><FormLabel>Address</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>)} />
                             <div className="grid grid-cols-3 gap-4">
                                <FormField control={form.control} name="city" render={({ field }) => (<FormItem><FormLabel>City</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>)} />
                                <FormField control={form.control} name="state" render={({ field }) => (<FormItem><FormLabel>State</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>)} />
                                <FormField control={form.control} name="pincode" render={({ field }) => (<FormItem><FormLabel>Pincode</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>)} />
                             </div>
                             <Separator/>
                             <div className="grid grid-cols-2 gap-4">
                                 <FormField control={form.control} name="flatNumber" render={({ field }) => (<FormItem><FormLabel>Flat No.</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>)} />
                                 <FormField control={form.control} name="residencyType" render={({ field }) => (<FormItem><FormLabel>Type</FormLabel><FormControl><RadioGroup onValueChange={field.onChange} defaultValue={field.value} className="flex items-center pt-2"><RadioGroupItem value="owner" id="owner" /><Label htmlFor="owner">Owner</Label><RadioGroupItem value="tenant" id="tenant" /><Label htmlFor="tenant">Tenant</Label></RadioGroup></FormControl><FormMessage /></FormItem>)} />
                             </div>
                        </CardContent>
                        <CardFooter><Button type="submit" className="w-full" disabled={form.formState.isSubmitting}>Complete Profile</Button></CardFooter>
                    </form>
                </Form>
            </Card>
        </div>
    );
}
