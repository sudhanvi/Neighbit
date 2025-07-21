import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { HomesHeader } from "@/components/homes/HomesHeader";

export default function MessagesPage() {
    return (
        <div>
            <HomesHeader />
            <main className="container mx-auto p-4 md:p-6">
                <Card>
                    <CardHeader>
                        <CardTitle>Messages (Coming Soon)</CardTitle>
                        <CardDescription>Communicate with potential buyers and tenants.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <p>Your real-time messaging interface will be here.</p>
                    </CardContent>
                </Card>
            </main>
        </div>
    );
}
