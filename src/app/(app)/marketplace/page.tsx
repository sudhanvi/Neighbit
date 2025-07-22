'use client';
import { useState, useEffect, useCallback } from 'react';
import { VendorCard } from '@/components/marketplace/vendor-card';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Search, PlusCircle, Wrench, Zap, Sun, Droplets } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { LocalServiceCard } from '@/components/local-services/local-service-card';
import { Skeleton } from '@/components/ui/skeleton';
import { useToast } from '@/hooks/use-toast';
import type { Vendor, LocalService } from '@/lib/types';

const categories = ['All', 'Groceries', 'Milk', 'Vegetables', 'Plumber', 'Electrician', 'Cleaning', 'Services'];

export default function MarketplacePage() {
    const [vendors, setVendors] = useState<Vendor[]>([]);
    const [services, setServices] = useState<LocalService[]>([]);
    const [loading, setLoading] = useState(true);
    const { toast } = useToast();

    const fetchData = useCallback(async () => {
        setLoading(true);
        try {
            const [vendorsRes, servicesRes] = await Promise.all([
                fetch('/api/vendors'),
                fetch('/api/local-services')
            ]);
            if (!vendorsRes.ok || !servicesRes.ok) throw new Error('Failed to fetch marketplace data');
            const vendorsData = await vendorsRes.json();
            const servicesData = await servicesRes.json();
            setVendors(vendorsData);
            setServices(servicesData);
        } catch (error) {
            toast({ title: "Error", description: "Could not fetch marketplace data.", variant: "destructive" });
        } finally {
            setLoading(false);
        }
    }, [toast]);

    useEffect(() => {
        fetchData();
    }, [fetchData]);

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                 <div><h1 className="text-3xl font-bold">Marketplace</h1><p className="text-muted-foreground">Find local vendors and services for your daily needs.</p></div>
                <Button asChild><Link href="/sign-up"><PlusCircle className="mr-2 h-4 w-4" />List Your Service</Link></Button>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4">
                 <div className="relative flex-1"><Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" /><Input placeholder="Search vendors..." className="pl-8" /></div>
                <Select defaultValue="all"><SelectTrigger className="w-full sm:w-[180px]"><SelectValue placeholder="Sort by" /></SelectTrigger><SelectContent><SelectItem value="all">Sort by: Popularity</SelectItem><SelectItem value="rating">Sort by: Rating</SelectItem><SelectItem value="newest">Sort by: Newest</SelectItem></SelectContent></Select>
            </div>

            <Tabs defaultValue="all">
                <TabsList className="grid w-full grid-cols-3 sm:w-auto sm:inline-flex md:grid-cols-4 lg:grid-cols-8">
                    {categories.map(c => (<TabsTrigger key={c} value={c.toLowerCase()}>{c}</TabsTrigger>))}
                </TabsList>
                {loading ? (
                    <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                        {[...Array(8)].map((_, i) => <Skeleton key={i} className="h-64 rounded-lg" />)}
                    </div>
                ) : (
                    <>
                    <TabsContent value="all" className="mt-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                        {vendors.map((v) => (<VendorCard key={v.id} vendor={v} />))}
                        {services.map((s) => (<LocalServiceCard key={s.id} service={s} />))}
                    </TabsContent>
                     <TabsContent value="services" className="mt-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                        {services.map((s) => (<LocalServiceCard key={s.id} service={s} />))}
                    </TabsContent>
                    {categories.slice(1).map(c => (
                        <TabsContent key={c} value={c.toLowerCase()} className="mt-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                            {vendors.filter(v => v.category === c).map((v) => (<VendorCard key={v.id} vendor={v} />))}
                        </TabsContent>
                    ))}
                    </>
                )}
            </Tabs>
        </div>
    );
}
