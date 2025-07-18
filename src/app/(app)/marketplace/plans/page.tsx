
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Check } from 'lucide-react';

const freePlanFeatures = [
    "Basic listing in the marketplace",
    "Visible to all residents",
    "Standard support"
];

const premiumPlanFeatures = [
    "Everything in the Basic plan",
    "Get a 'Verified' badge for trust",
    "Priority placement in search results",
    "Access to performance analytics",
    "Premium support"
];

export default function VendorPlansPage() {
    return (
        <div className="space-y-8">
            <div className="text-center">
                <h1 className="text-4xl font-bold tracking-tight">Vendor Plans</h1>
                <p className="mt-2 text-lg text-muted-foreground">
                    Choose the best plan to grow your business in the community.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                <Card className="flex flex-col">
                    <CardHeader>
                        <CardTitle>Basic Plan</CardTitle>
                        <CardDescription>Get started and list your service for free.</CardDescription>
                    </CardHeader>
                    <CardContent className="flex-1 space-y-4">
                        <div className="text-4xl font-bold">
                            Free
                        </div>
                        <ul className="space-y-2">
                           {freePlanFeatures.map((feature, index) => (
                                <li key={index} className="flex items-center gap-2">
                                    <Check className="h-5 w-5 text-primary" />
                                    <span className="text-muted-foreground">{feature}</span>
                                </li>
                           ))}
                        </ul>
                    </CardContent>
                    <CardFooter>
                        <Button variant="outline" className="w-full" disabled>
                            Currently Active
                        </Button>
                    </CardFooter>
                </Card>

                <Card className="border-primary flex flex-col shadow-lg">
                    <CardHeader>
                        <CardTitle>Premium Plan</CardTitle>
                        <CardDescription>Unlock powerful features to boost your visibility and sales.</CardDescription>
                    </CardHeader>
                    <CardContent className="flex-1 space-y-4">
                        <div className="text-4xl font-bold">
                            ₹499 <span className="text-lg font-normal text-muted-foreground">/ month</span>
                        </div>
                         <ul className="space-y-2">
                           {premiumPlanFeatures.map((feature, index) => (
                                <li key={index} className="flex items-center gap-2">
                                    <Check className="h-5 w-5 text-primary" />
                                    <span>{feature}</span>
                                </li>
                           ))}
                        </ul>
                    </CardContent>
                    <CardFooter>
                        <Button className="w-full">
                            Upgrade to Premium
                        </Button>
                    </CardFooter>
                </Card>
            </div>
        </div>
    );
}
