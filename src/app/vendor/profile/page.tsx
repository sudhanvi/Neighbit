'use client';
import { useState, useEffect, useCallback } from 'react';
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
import { Skeleton } from '@/components/ui/skeleton';

const categories = ['Groceries', 'Milk', 'Vegetables', 'Plumber', 'Electrician', 'Cleaning', 'Services'];

interface VendorProfile {
    id: string;
    name: string;
    category: string;
    phone: string;
    description: string;
}

export default function VendorProfilePage() {
    const { toast } = useToast();
    const { user } = useAuth();
    const [loading, setLoading] = useState(false);
    const [pageLoading, setPageLoading] = useState(true);
    const [vendorProfile, setVendorProfile] = useState<VendorProfile | null>(null);

    const fetchVendorProfile = useCallback(async () => {
        setPageLoading(true);
        try {
            const data = await apiClient.get<VendorProfile>('/api/vendors/by-user');
            setVendorProfile(data);
        } catch (error: any) {
             toast({ title: "Error", description: error.message || "Could not load your vendor profile.", variant: "destructive" });
        } finally {
            setPageLoading(false);
        }
    }, [toast]);

    useEffect(() => {
        if (user) {
            fetchVendorProfile();
        }
    }, [user, fetchVendorProfile]);
    
    const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        if (!vendorProfile) return;
        setLoading(true);
        try {
            await apiClient.patch(`/api/vendors/${vendorProfile.id}`, {
                name: vendorProfile.name,
                category: vendorProfile.category,
                phone: vendorProfile.phone,
                description: vendorProfile.description,
            });
            toast({ title: "Profile Updated!", description: "Your business information has been saved." });
        } catch (error: any) {
            toast({ title: "Error", description: error.message || "Could not update profile.", variant: "destructive" });
        } finally {
            setLoading(false);
        }
    };

    if (pageLoading) {
        return <Card><CardHeader><Skeleton className="h-8 w-1/2" /></CardHeader><CardContent><Skeleton className="h-64 w-full" /></CardContent></Card>
    }

    if (!vendorProfile) {
        return <p>Could not load vendor profile.</p>
    }

    return (
        <Card>
            <CardHeader><CardTitle>Business Profile</CardTitle><CardDescription>Manage your public business information.</CardDescription></CardHeader>
            <form onSubmit={handleSubmit}>
                <CardContent className="space-y-6">
                    <div className="grid gap-2">
                        <Label htmlFor="business-name">Business Name</Label>
                        <Input id="business-name" value={vendorProfile.name} onChange={(e) => setVendorProfile({...vendorProfile, name: e.target.value})} />
                    </div>
                    <div className="grid gap-2">
                        <Label htmlFor="category">Service Category</Label>
                        <Select value={vendorProfile.category} onValueChange={(value) => setVendorProfile({...vendorProfile, category: value})}>
                            <SelectTrigger id="category"><SelectValue placeholder="Select a category" /></SelectTrigger>
                            <SelectContent>{categories.map(cat => (<SelectItem key={cat} value={cat}>{cat}</SelectItem>))}</SelectContent>
                        </Select>
                    </div>
                    <div className="grid gap-2">
                        <Label htmlFor="phone">Contact Phone</Label>
                        <Input id="phone" type="tel" value={vendorProfile.phone} onChange={(e) => setVendorProfile({...vendorProfile, phone: e.target.value})} />
                    </div>
                    <div className="grid gap-2">
                        <Label htmlFor="description">Business Description</Label>
                        <Textarea id="description" value={vendorProfile.description} onChange={(e) => setVendorProfile({...vendorProfile, description: e.target.value})} />
                    </div>
                </CardContent>
                <CardFooter>
                    <Button type="submit" disabled={loading}>{loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}Save Changes</Button>
                </CardFooter>
            </form>
        </Card>
    );
}
