'use client';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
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

const formSchema = z.object({
  fullName: z.string().min(3),
  societyName: z.string().min(5),
  address: z.string().min(5),
  city: z.string().min(2),
  state: z.string().min(2),
  pincode: z.string().length(6),
  flatNumber: z.string().min(1),
  residencyType: z.enum(['owner', 'tenant']),
});

type ProfileFormValues = z.infer<typeof formSchema>;

export default function CreateProfilePage() {
    const { user } = useAuth();
    const router = useRouter();
    const { toast } = useToast();
    
    const form = useForm<ProfileFormValues>({
        resolver: zodResolver(formSchema),
        defaultValues: { fullName: user?.displayName || '', residencyType: 'owner' },
    });

    const onSubmit = async (data: ProfileFormValues) => {
        if (!user) return;
        try {
            await apiClient.post('/api/profiles', { userId: user.uid, ...data });
            toast({ title: "Profile Created!", description: "Welcome to Neighbit!" });
            window.location.href = '/dashboard';
        } catch (error: any) {
            toast({ title: "Error", description: error.message, variant: "destructive"});
        }
    };

    return (
        <div className="flex items-center justify-center min-h-screen p-4 bg-muted/40">
            <Card className="w-full max-w-lg">
                <CardHeader><CardTitle>Create Your Profile</CardTitle><CardDescription>A few more details to get you started.</CardDescription></CardHeader>
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)}>
                        <CardContent className="space-y-4">
                             <FormField control={form.control} name="fullName" render={({ field }) => (<FormItem><FormLabel>Full Name</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>)} />
                             <Separator/>
                             <FormField control={form.control} name="societyName" render={({ field }) => (<FormItem><FormLabel>Society / Building Name</FormLabel><FormControl><Input placeholder="e.g., Serene Gardens" {...field} /></FormControl><FormMessage /></FormItem>)} />
                             <FormField control={form.control} name="address" render={({ field }) => (<FormItem><FormLabel>Address Line</FormLabel><FormControl><Input placeholder="e.g., 123 Green Valley" {...field} /></FormControl><FormMessage /></FormItem>)} />
                             <div className="grid grid-cols-3 gap-4">
                                <FormField control={form.control} name="city" render={({ field }) => (<FormItem><FormLabel>City</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>)} />
                                <FormField control={form.control} name="state" render={({ field }) => (<FormItem><FormLabel>State</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>)} />
                                <FormField control={form.control} name="pincode" render={({ field }) => (<FormItem><FormLabel>Pincode</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>)} />
                             </div>
                             <Separator/>
                             <div className="grid grid-cols-2 gap-4">
                                 <FormField control={form.control} name="flatNumber" render={({ field }) => (<FormItem><FormLabel>Flat / House Number</FormLabel><FormControl><Input placeholder="e.g., A-502" {...field} /></FormControl><FormMessage /></FormItem>)} />
                                 <FormField control={form.control} name="residencyType" render={({ field }) => (<FormItem><FormLabel>Residency Type</FormLabel><FormControl><RadioGroup onValueChange={field.onChange} defaultValue={field.value} className="flex items-center gap-4 pt-2"><RadioGroupItem value="owner" id="owner" /><Label htmlFor="owner">Owner</Label><RadioGroupItem value="tenant" id="tenant" /><Label htmlFor="tenant">Tenant</Label></RadioGroup></FormControl><FormMessage /></FormItem>)} />
                             </div>
                        </CardContent>
                        <CardFooter><Button type="submit" className="w-full" disabled={form.formState.isSubmitting}>Complete Profile</Button></CardFooter>
                    </form>
                </Form>
            </Card>
        </div>
    );
}
