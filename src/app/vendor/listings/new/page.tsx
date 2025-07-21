'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Loader2, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { useVendor } from '@/context/VendorContext';

export default function NewListingPage() {
    const router = useRouter();
    const { addListing } = useVendor();
    const [loading, setLoading] = useState(false);
    
    const [name, setName] = useState('');
    const [price, setPrice] = useState('');
    const [description, setDescription] = useState('');


    const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        setLoading(true);

        await new Promise(resolve => setTimeout(resolve, 1000));
        
        addListing({
            name,
            price: parseFloat(price) || 0,
        });

        router.push('/vendor/listings');
    };

    return (
        <div className="max-w-2xl mx-auto">
             <Link href="/vendor/listings" className="flex items-center gap-2 text-sm text-muted-foreground mb-4 hover:underline">
                <ArrowLeft className="h-4 w-4" />
                Back to all listings
            </Link>
            <Card>
                <CardHeader>
                    <CardTitle className="text-2xl">Add New Listing</CardTitle>
                    <CardDescription>
                        Fill out the details below to add a new product or service to the marketplace.
                    </CardDescription>
                </CardHeader>
                <form onSubmit={handleSubmit}>
                    <CardContent className="space-y-6">
                        <div className="grid gap-2">
                            <Label htmlFor="listing-name">Product / Service Name</Label>
                            <Input id="listing-name" value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g., Organic Milk (1L)" required />
                        </div>

                        <div className="grid gap-2">
                            <Label htmlFor="price">Price (INR)</Label>
                            <Input id="price" type="number" value={price} onChange={(e) => setPrice(e.target.value)} placeholder="e.g., 60" required />
                        </div>

                        <div className="grid gap-2">
                            <Label htmlFor="description">Description</Label>
                            <Textarea id="description" value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Describe your product or service..." className="min-h-[120px]" />
                        </div>

                         <div className="grid gap-2">
                            <Label htmlFor="image">Product Image</Label>
                            <Input id="image" type="file" accept="image/png, image/jpeg" />
                        </div>
                    </CardContent>
                    <CardFooter>
                        <Button type="submit" className="w-full sm:w-auto" disabled={loading}>
                            {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                            Add Listing
                        </Button>
                    </CardFooter>
                </form>
            </Card>
        </div>
    );
}
