'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { Loader2 } from 'lucide-react';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useAuth } from '@/context/AuthContext';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';

const categories = ['Groceries', 'Milk', 'Vegetables', 'Plumber', 'Electrician', 'Cleaning', 'Services'];

// Define the form validation schema with Zod
const formSchema = z.object({
  businessName: z.string().min(3, { message: "Business name must be at least 3 characters." }),
  category: z.string({ required_error: "Please select a category." }),
  phone: z.string().length(10, { message: "Please enter a valid 10-digit phone number." }),
  description: z.string().max(300, { message: "Description cannot exceed 300 characters." }).optional(),
});

type VendorProfileFormValues = z.infer<typeof formSchema>;

export default function CreateVendorProfilePage() {
    const router = useRouter();
    const { toast } = useToast();
    const { user } = useAuth();
    
    const form = useForm<VendorProfileFormValues>({
        resolver: zodResolver(formSchema),
        defaultValues: { businessName: '', phone: '', description: '' },
    });

    const { isSubmitting } = form.formState;

    const onSubmit = async (data: VendorProfileFormValues) => {
        if (!user) {
            toast({ title: "Error", description: "You must be logged in.", variant: "destructive"});
            return;
        }
        
        try {
            const response = await fetch('/api/vendors', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ userId: user.uid, ...data }),
            });

            if (!response.ok) throw new Error('Failed to create vendor profile');

            toast({ title: "Vendor Profile Created!", description: "You can now create your listings." });
            localStorage.setItem('profileComplete', 'true');
            router.push('/vendor/dashboard');
        } catch (error) {
            toast({ title: "Error", description: "Could not create your profile.", variant: "destructive"});
        }
    };

    return (
        <div className="flex flex-col items-center justify-center min-h-screen p-4 bg-muted/40">
            <Card className="w-full max-w-lg">
                <CardHeader>
                    <CardTitle className="text-2xl">Create Your Vendor Profile</CardTitle>
                    <CardDescription>Tell us more about your business to get started.</CardDescription>
                </CardHeader>
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)}>
                        <CardContent className="space-y-6">
                            <FormField control={form.control} name="businessName" render={({ field }) => (
                                <FormItem><FormLabel>Business Name</FormLabel><FormControl><Input placeholder="e.g. Fresh Farms Daily" {...field} /></FormControl><FormMessage /></FormItem>
                            )} />

                            <FormField control={form.control} name="category" render={({ field }) => (
                                <FormItem><FormLabel>Service Category</FormLabel>
                                <Select onValueChange={field.onChange} defaultValue={field.value}>
                                    <FormControl><SelectTrigger><SelectValue placeholder="Select a category" /></SelectTrigger></FormControl>
                                    <SelectContent>{categories.map(cat => (<SelectItem key={cat} value={cat}>{cat}</SelectItem>))}</SelectContent>
                                </Select><FormMessage /></FormItem>
                            )} />

                             <FormField control={form.control} name="phone" render={({ field }) => (
                                <FormItem><FormLabel>Contact Phone</FormLabel><FormControl>
                                    <div className="flex items-center gap-2">
                                        <div className="flex h-10 w-16 items-center justify-center rounded-md border border-input bg-background px-3 py-2 text-sm text-muted-foreground">+91</div>
                                        <Input type="tel" placeholder="98765 43210" {...field} className="flex-1" />
                                    </div>
                                </FormControl><FormMessage /></FormItem>
                            )} />
                            
                            <FormField control={form.control} name="description" render={({ field }) => (
                                <FormItem><FormLabel>Business Description</FormLabel><FormControl><Textarea placeholder="Briefly describe the services you offer..." {...field} /></FormControl><FormMessage /></FormItem>
                            )} />
                        </CardContent>
                        <CardFooter>
                            <Button type="submit" className="w-full" disabled={isSubmitting}>
                                {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                                Complete Profile
                            </Button>
                        </CardFooter>
                    </form>
                </Form>
            </Card>
        </div>
    );
}
