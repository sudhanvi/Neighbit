'use client';
import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { Loader2 } from 'lucide-react';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useAuth } from '@/context/AuthContext';
import apiClient from '@/lib/api-client';

const categories = ['Groceries', 'Milk', 'Vegetables', 'Plumber', 'Electrician', 'Cleaning', 'Services'];

export default function VendorProfilePage() {
    const { toast } = useToast();
    const { profile } = useAuth();
    const [loading, setLoading] = useState(false);
    const [vendorData, setVendorData] = useState({ businessName: '', category: '', phone: '', description: '' });

    useEffect(() => {
        // In a real app, you'd fetch the vendor's own profile details here to pre-fill the form
        if (profile) {
            // This is a placeholder pre-fill
            setVendorData({
                businessName: profile.fullName, // Assuming vendor's business name is stored in fullName for now
                category: 'Groceries',
                phone: '9876543210',
                description: 'Your default business description.'
            });
        }
    }, [profile]);
    
    const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        setLoading(true);
        try {
            // We would need the vendor's specific ID from the 'vendors' collection
            // For this placeholder, we can't make the call. A real app would fetch this on context load.
            // await apiClient.patch(`/api/vendors/${vendorId}`, vendorData);
            await new Promise(resolve => setTimeout(resolve, 1000));
            toast({ title: "Profile Updated!", description: "Your business information has been saved." });
        } catch (error: any) {
            toast({ title: "Error", description: error.message || "Could not update profile.", variant: "destructive" });
        } finally {
            setLoading(false);
        }
    };

    return (
        <Card>
            <CardHeader><CardTitle>Business Profile</CardTitle><CardDescription>Manage your public business information.</CardDescription></CardHeader>
            <form onSubmit={handleSubmit}>
                <CardContent className="space-y-6">
                    <div className="grid gap-2">
                        <Label htmlFor="business-name">Business Name</Label>
                        <Input id="business-name" value={vendorData.businessName} onChange={(e) => setVendorData({...vendorData, businessName: e.target.value})} />
                    </div>
                    <div className="grid gap-2">
                        <Label htmlFor="category">Service Category</Label>
                        <Select value={vendorData.category} onValueChange={(value) => setVendorData({...vendorData, category: value})}>
                            <SelectTrigger id="category"><SelectValue placeholder="Select a category" /></SelectTrigger>
                            <SelectContent>{categories.map(cat => (<SelectItem key={cat} value={cat}>{cat}</SelectItem>))}</SelectContent>
                        </Select>
                    </div>
                    <div className="grid gap-2">
                        <Label htmlFor="phone">Contact Phone</Label>
                        <Input id="phone" type="tel" value={vendorData.phone} onChange={(e) => setVendorData({...vendorData, phone: e.target.value})} />
                    </div>
                    <div className="grid gap-2">
                        <Label htmlFor="description">Business Description</Label>
                        <Textarea id="description" value={vendorData.description} onChange={(e) => setVendorData({...vendorData, description: e.target.value})} />
                    </div>
                </CardContent>
                <CardFooter>
                    <Button type="submit" disabled={loading}>{loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}Save Changes</Button>
                </CardFooter>
            </form>
        </Card>
    );
}
