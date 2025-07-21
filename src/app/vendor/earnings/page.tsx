import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';

export default function VendorEarningsPage() {
    return (
        <div className="flex flex-col gap-6">
            <Card>
                <CardHeader>
                    <CardTitle>Earnings</CardTitle>
                    <CardDescription>Track your sales and payouts.</CardDescription>
                </CardHeader>
                <CardContent>
                    <p>Your earnings reports and transaction history will be displayed here.</p>
                </CardContent>
            </Card>
        </div>
    );
}
