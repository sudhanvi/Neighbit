import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';

export default function VendorProfilePage() {
    return (
        <div className="flex flex-col gap-6">
            <Card>
                <CardHeader>
                    <CardTitle>Business Profile</CardTitle>
                    <CardDescription>Manage your public business information.</CardDescription>
                </CardHeader>
                <CardContent>
                    <p>Your vendor profile editing form will be here.</p>
                </CardContent>
            </Card>
        </div>
    );
}
