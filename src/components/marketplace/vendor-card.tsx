'use client'; // This component is interactive, so it should be a client component
import Image from 'next/image';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import type { Vendor } from '@/lib/types';
import { Star, BadgeCheck } from 'lucide-react';

type VendorCardProps = {
    vendor: Vendor;
};

export function VendorCard({ vendor }: VendorCardProps) {
    return (
        <Card className="overflow-hidden transition-all hover:shadow-lg">
            <CardHeader className="p-0">
                <div className="relative h-40 w-full">
                    <Image
                        src={vendor.image}
                        alt={vendor.name}
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                    {vendor.isVerified && (
                        <Badge variant="default" className="absolute top-2 right-2 gap-1 bg-primary/80 backdrop-blur-sm">
                            <BadgeCheck className="h-4 w-4" />
                            Verified
                        </Badge>
                    )}
                </div>
            </CardHeader>
            <CardContent className="p-4">
                <div className="flex justify-between items-start">
                    <div>
                        <CardTitle className="text-lg font-semibold mb-1">{vendor.name}</CardTitle>
                        <CardDescription>{vendor.category}</CardDescription>
                    </div>
                    <div className="flex items-center gap-1 text-sm font-medium text-amber-500">
                        <Star className="h-4 w-4 fill-amber-400 text-amber-500" />
                        <span>{vendor.rating.toFixed(1)}</span>
                    </div>
                </div>
                <Button asChild className="w-full mt-4">
                    <Link href={`/marketplace/${vendor.id}`}>View Products</Link>
                </Button>
            </CardContent>
        </Card>
    );
}
