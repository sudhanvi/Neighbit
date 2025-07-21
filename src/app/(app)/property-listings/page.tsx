import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';

export default function PropertyListingsPage() {
    return (
        <div className="flex flex-col gap-6">
            <Card>
                <CardHeader>
                    <CardTitle>Property Listings (Coming Soon)</CardTitle>
                    <CardDescription>Browse rental and sale listings in your society and nearby areas.</CardDescription>
                </CardHeader>
                <CardContent>
                    <p>This feature is currently under development. Stay tuned!</p>
                </CardContent>
            </Card>
        </div>
    );
}
