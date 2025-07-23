'use client';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { useToast } from '@/hooks/use-toast';
import apiClient from '@/lib/api-client';

const faqItems = [
    { q: "How do I update my profile?", a: "You can update your name and flat number by navigating to the 'My Profile' page from the sidebar or the user menu in the top right." },
    { q: "How does visitor approval work?", a: "When a security guard checks in a visitor for your flat, a notification card will appear on your dashboard. You can approve or deny their entry from there." },
    { q: "How do I log a complaint?", a: "Navigate to the 'Complaints' page and use the form on the left. Our AI will help suggest a category for you." },
    { q: "Who can see the community directory?", a: "The community directory is only visible to verified residents of your society to ensure privacy and security." }
];

const formSchema = z.object({
  subject: z.string().min(5, "Subject must be at least 5 characters."),
  message: z.string().min(20, "Message must be at least 20 characters."),
});

type SupportFormValues = z.infer<typeof formSchema>;

export default function SupportPage() {
    const { toast } = useToast();
    const form = useForm<SupportFormValues>({
        resolver: zodResolver(formSchema),
        defaultValues: { subject: '', message: '' },
    });

    const onSubmit = async (data: SupportFormValues) => {
        try {
            await apiClient.post('/api/support-tickets', data);
            toast({ title: "Request Submitted", description: "Our support team will get back to you shortly." });
            form.reset();
        } catch (error: any) {
             toast({ title: "Error", description: error.message, variant: "destructive"});
        }
    };

    return (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <div>
                <h1 className="text-3xl font-bold">Support & FAQ</h1>
                <p className="text-muted-foreground mt-2">Find answers to common questions or get in touch with our team.</p>
                <Accordion type="single" collapsible className="w-full mt-8">
                    {faqItems.map((item, index) => (
                        <AccordionItem value={`item-${index}`} key={index}>
                            <AccordionTrigger>{item.q}</AccordionTrigger>
                            <AccordionContent>{item.a}</AccordionContent>
                        </AccordionItem>
                    ))}
                </Accordion>
            </div>
            <Card>
                <CardHeader>
                    <CardTitle>Contact Support</CardTitle>
                    <CardDescription>Can't find an answer? Send us a message.</CardDescription>
                </CardHeader>
                 <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)}>
                        <CardContent className="space-y-4">
                            <FormField control={form.control} name="subject" render={({ field }) => (
                                <FormItem><FormLabel>Subject</FormLabel><FormControl><Input placeholder="e.g., Issue with profile update" {...field} /></FormControl><FormMessage /></FormItem>
                            )} />
                             <FormField control={form.control} name="message" render={({ field }) => (
                                <FormItem><FormLabel>Your Message</FormLabel><FormControl><Textarea placeholder="Please describe your issue in detail..." className="min-h-[150px]" {...field} /></FormControl><FormMessage /></FormItem>
                            )} />
                        </CardContent>
                        <CardFooter>
                            <Button type="submit" disabled={form.formState.isSubmitting}>Submit Request</Button>
                        </CardFooter>
                    </form>
                </Form>
            </Card>
        </div>
    );
}
