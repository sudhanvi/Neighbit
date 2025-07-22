'use client';
import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { PlusCircle, MoreHorizontal, Package } from 'lucide-react';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { useVendor } from '@/context/VendorContext';
import { Skeleton } from '@/components/ui/skeleton';
import { EmptyState } from '@/components/ui/empty-state';

function ListingsSkeleton() {
    return (
        <div className="space-y-2">
            {[...Array(3)].map((_, i) => (
                 <div key={i} className="flex items-center space-x-4 p-2">
                    <Skeleton className="h-8 w-1/2" /><Skeleton className="h-8 w-1/4" /><Skeleton className="h-8 w-1/4" />
                </div>
            ))}
        </div>
    )
}

export default function VendorListingsPage() {
    const { listings, loading } = useVendor();

    return (
        <div className="flex flex-col gap-6">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold">My Listings</h1>
                    <p className="text-muted-foreground">Manage your products and services for the marketplace.</p>
                </div>
                <Button asChild>
                    <Link href="/vendor/listings/new">
                        <PlusCircle className="mr-2 h-4 w-4" />
                        Add New Listing
                    </Link>
                </Button>
            </div>
            {loading ? (
                <Card><CardContent className="pt-6"><ListingsSkeleton /></CardContent></Card>
            ) : listings.length > 0 ? (
                <Card>
                    <CardContent className="pt-6">
                        <Table>
                            <TableHeader><TableRow><TableHead>Product / Service</TableHead><TableHead>Price (INR)</TableHead><TableHead>Status</TableHead><TableHead><span className="sr-only">Actions</span></TableHead></TableRow></TableHeader>
                            <TableBody>
                                {listings.map((listing) => (
                                    <TableRow key={listing.id}>
                                        <TableCell className="font-medium">{listing.name}</TableCell>
                                        <TableCell>?{listing.price.toFixed(2)}</TableCell>
                                        <TableCell><Badge variant={listing.status === 'Active' ? 'default' : 'outline'}>{listing.status}</Badge></TableCell>
                                        <TableCell>
                                            <DropdownMenu><DropdownMenuTrigger asChild><Button aria-haspopup="true" size="icon" variant="ghost"><MoreHorizontal className="h-4 w-4" /><span className="sr-only">Toggle menu</span></Button></DropdownMenuTrigger><DropdownMenuContent align="end"><DropdownMenuItem>Edit</DropdownMenuItem><DropdownMenuItem>Archive</DropdownMenuItem><DropdownMenuItem className="text-destructive">Delete</DropdownMenuItem></DropdownMenuContent></DropdownMenu>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>
            ) : (
                <EmptyState 
                    Icon={Package}
                    title="You have no listings yet"
                    description="Add your products or services to make them visible to residents in the marketplace."
                    action={{ label: "Add Your First Listing", href: "/vendor/listings/new" }}
                />
            )}
        </div>
    );
}
