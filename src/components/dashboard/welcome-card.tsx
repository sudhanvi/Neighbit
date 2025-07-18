import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { user, society } from '@/lib/data';

export function WelcomeCard() {
    return (
        <Card>
            <CardHeader>
                <CardTitle>Welcome back, {user.name}!</CardTitle>
                <CardDescription>Here's a quick overview of what's happening at {society.name}.</CardDescription>
            </CardHeader>
        </Card>
    );
}
