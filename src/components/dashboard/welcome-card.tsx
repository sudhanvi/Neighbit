import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { user } from '@/lib/data';

export function WelcomeCard() {
    return (
        <Card>
            <CardHeader>
                <CardTitle>Welcome back, {user.name}!</CardTitle>
                <CardDescription>Here's a quick overview of your society's activities.</CardDescription>
            </CardHeader>
        </Card>
    );
}
