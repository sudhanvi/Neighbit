import Image from 'next/image';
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
                <div className="relative">
                    <Image
                        src={vendor.image}
                        alt={vendor.name}
                        width={400}
                        height={300}
                        className="w-full h-40 object-cover"
                        data-ai-hint={vendor['data-ai-hint']}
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
                <Button className="w-full mt-4">View Products</Button>
            </CardContent>
        </Card>
    );
}
