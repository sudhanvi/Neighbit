import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';

export default function VendorDashboardPage() {
    return (
        <div className="flex flex-col gap-6">
            <Card>
                <CardHeader>
                    <CardTitle>Vendor Dashboard</CardTitle>
                    <CardDescription>Welcome! Here's an overview of your business on Neighbit.</CardDescription>
                </CardHeader>
                <CardContent>
                    <p>Your listings, earnings, and performance metrics will appear here.</p>
                </CardContent>
            </Card>
        </div>
    );
}
