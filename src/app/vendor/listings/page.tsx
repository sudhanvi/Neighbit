import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';

export default function VendorListingsPage() {
    return (
        <div className="flex flex-col gap-6">
            <Card>
                <CardHeader>
                    <CardTitle>My Listings</CardTitle>
                    <CardDescription>Manage your products and services here.</CardDescription>
                </CardHeader>
                <CardContent>
                    <p>A list of your services will appear here. You can add, edit, or remove them.</p>
                </CardContent>
            </Card>
        </div>
    );
}
