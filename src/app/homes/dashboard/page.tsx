import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { HomesHeader } from "@/components/homes/HomesHeader";

export default function HomesDashboardPage() {
    return (
        <div>
            <HomesHeader />
            <main className="container mx-auto p-4 md:p-6">
                <Card>
                    <CardHeader>
                        <CardTitle>Welcome to your Homes Dashboard</CardTitle>
                        <CardDescription>Manage your property listings, view messages, and track performance.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <p>Your property dashboard will be here.</p>
                    </CardContent>
                </Card>
            </main>
        </div>
    );
}
