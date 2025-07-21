'use client';
import { useState, useEffect, useCallback } from 'react';
import { VendorCard } from '@/components/marketplace/vendor-card';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Search, PlusCircle } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { LocalServiceCard } from '@/components/local-services/local-service-card';
import { Skeleton } from '@/components/ui/skeleton';
import { useToast } from '@/hooks/use-toast';
import type { Vendor } from '@/lib/types';
import { localServices } from '@/lib/data';

const categories = ['All', 'Groceries', 'Milk', 'Vegetables', 'Plumber', 'Electrician', 'Cleaning', 'Services'];

export default function MarketplacePage() {
    const [vendors, setVendors] = useState<Vendor[]>([]);
    const [loading, setLoading] = useState(true);
    const { toast } = useToast();

    const fetchVendors = useCallback(async () => {
        setLoading(true);
        try {
            const response = await fetch('/api/vendors');
            if (!response.ok) throw new Error('Failed to fetch vendors');
            const data = await response.json();
            setVendors(data);
        } catch (error) {
            toast({ title: "Error", description: "Could not fetch vendors.", variant: "destructive" });
        } finally {
            setLoading(false);
        }
    }, [toast]);

    useEffect(() => {
        fetchVendors();
    }, [fetchVendors]);

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                 <div>
                    <h1 className="text-3xl font-bold">Marketplace</h1>
                    <p className="text-muted-foreground">Find local vendors and services for your daily needs.</p>
                </div>
                <Button asChild>
                    <Link href="/marketplace/register">
                        <PlusCircle className="mr-2 h-4 w-4" />
                        List Your Service
                    </Link>
                </Button>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4">
                 <div className="relative flex-1">
                    <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input placeholder="Search vendors..." className="pl-8" />
                </div>
                <Select defaultValue="all">
                    <SelectTrigger className="w-full sm:w-[180px]">
                        <SelectValue placeholder="Sort by" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="all">Sort by: Popularity</SelectItem>
                        <SelectItem value="rating">Sort by: Rating</SelectItem>
                        <SelectItem value="newest">Sort by: Newest</SelectItem>
                    </SelectContent>
                </Select>
            </div>

            <Tabs defaultValue="all">
                <TabsList className="grid w-full grid-cols-3 sm:w-auto sm:inline-flex md:grid-cols-4 lg:grid-cols-8">
                    {categories.map(category => (
                        <TabsTrigger key={category} value={category.toLowerCase()}>{category}</TabsTrigger>
                    ))}
                </TabsList>
                {loading ? (
                    <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                        {[...Array(4)].map((_, i) => <Skeleton key={i} className="h-64 rounded-lg" />)}
                    </div>
                ) : (
                    <>
                    <TabsContent value="all" className="mt-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                        {vendors.map((vendor) => (
                            <VendorCard key={vendor.id} vendor={vendor} />
                        ))}
                         {localServices.map((service) => (
                            <LocalServiceCard key={service.id} service={service} />
                        ))}
                    </TabsContent>
                     <TabsContent value="services" className="mt-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                        {localServices.map((service) => (
                            <LocalServiceCard key={service.id} service={service} />
                        ))}
                    </TabsContent>
                    {categories.slice(1).map(category => (
                        <TabsContent key={category} value={category.toLowerCase()} className="mt-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                            {vendors.filter(v => v.category === category).map((vendor) => (
                                <VendorCard key={vendor.id} vendor={vendor} />
                            ))}
                        </TabsContent>
                    ))}
                    </>
                )}
            </Tabs>
        </div>
    );
}
