'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { Loader2 } from 'lucide-react';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

const categories = ['Groceries', 'Milk', 'Vegetables', 'Plumber', 'Electrician', 'Cleaning', 'Services'];

export default function CreateVendorProfilePage() {
    const router = useRouter();
    const { toast } = useToast();
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        setLoading(true);
        await new Promise(resolve => setTimeout(resolve, 1500));
        
        toast({
            title: "Vendor Profile Created!",
            description: "You can now create your listings.",
        });

        localStorage.setItem('profileComplete', 'true');
        router.push('/vendor/dashboard');
    };

    return (
        <div className="flex flex-col items-center justify-center min-h-screen p-4 bg-muted/40">
            <Card className="w-full max-w-lg">
                <CardHeader>
                    <CardTitle className="text-2xl">Create Your Vendor Profile</CardTitle>
                    <CardDescription>
                        Tell us more about your business to get started.
                    </CardDescription>
                </CardHeader>
                <form onSubmit={handleSubmit}>
                    <CardContent className="space-y-6">
                       <div className="grid gap-2">
                            <Label htmlFor="business-name">Business Name</Label>
                            <Input id="business-name" placeholder="e.g. Fresh Farms Daily" required />
                        </div>
                         <div className="grid gap-2">
                            <Label htmlFor="category">Service Category</Label>
                             <Select>
                                <SelectTrigger id="category">
                                    <SelectValue placeholder="Select a category" />
                                </SelectTrigger>
                                <SelectContent>
                                    {categories.map(category => (
                                        <SelectItem key={category} value={category}>{category}</SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>
                         <div className="grid gap-2">
                            <Label htmlFor="phone">Contact Phone</Label>
                            <div className="flex items-center gap-2">
                                <div className="flex h-10 w-16 items-center justify-center rounded-md border border-input bg-background px-3 py-2 text-sm text-muted-foreground">+91</div>
                                <Input id="phone" type="tel" placeholder="98765 43210" required className="flex-1" />
                            </div>
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="description">Business Description</Label>
                            <Textarea id="description" placeholder="Briefly describe the services you offer..." />
                        </div>
                    </CardContent>
                    <CardFooter>
                        <Button type="submit" className="w-full" disabled={loading}>
                            {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                            Complete Profile
                        </Button>
                    </CardFooter>
                </form>
            </Card>
        </div>
    );
}
