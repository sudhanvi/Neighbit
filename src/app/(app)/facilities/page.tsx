'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { useToast } from '@/hooks/use-toast';
import type { Facility } from '@/lib/types';

export default function FacilitiesPage() {
    const [facilities, setFacilities] = useState<Facility[]>([]);
    const [loading, setLoading] = useState(true);
    const { toast } = useToast();

    useEffect(() => {
        const fetchFacilities = async () => {
            try {
                const response = await fetch('/api/facilities');
                if (!response.ok) throw new Error('Failed to fetch facilities');
                const data = await response.json();
                setFacilities(data);
            } catch (error) {
                toast({ title: "Error", description: "Could not load facilities.", variant: "destructive" });
            } finally {
                setLoading(false);
            }
        };
        fetchFacilities();
    }, [toast]);

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold">Book a Facility</h1>
                <p className="text-muted-foreground">Browse and book society amenities for your use.</p>
            </div>
            {loading ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {[...Array(3)].map((_, i) => <Skeleton key={i} className="h-80 rounded-lg" />)}
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {facilities.map(facility => (
                        <Card key={facility.id} className="overflow-hidden">
                            <CardHeader className="p-0">
                                <Image src={facility.image} alt={facility.name} width={400} height={200} className="w-full h-40 object-cover" />
                            </CardHeader>
                            <CardContent className="p-4">
                                <CardTitle>{facility.name}</CardTitle>
                                <CardDescription>{facility.description}</CardDescription>
                            </CardContent>
                            <CardFooter>
                                <Button asChild className="w-full">
                                    <Link href={`/facilities/${facility.id}`}>View Availability & Book</Link>
                                </Button>
                            </CardFooter>
                        </Card>
                    ))}
                </div>
            )}
        </div>
    );
}
