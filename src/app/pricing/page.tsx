import { Header } from "@/components/landing/Header";
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Check } from 'lucide-react';
import Link from "next/link";

const vendorFreePlanFeatures = [ "Basic listing in the marketplace", "Visible to all residents", "Standard support" ];
const vendorPremiumPlanFeatures = [ "Everything in the Basic plan", "Get a 'Verified' badge for trust", "Priority placement in search results", "Access to performance analytics", "Premium support" ];
const societyBasicFeatures = [ "Digital Notice Board", "Basic Complaint Management", "Resident Directory", "Standard Support" ];
const societyPremiumFeatures = [ "All Basic Features", "Advanced Complaint Tracking", "Visitor Management Module", "Facility Booking System", "Admin Analytics Dashboard", "Priority Support" ];

export default function PricingPage() {
    return (
        <div className="flex flex-col min-h-screen bg-gray-50">
            <Header />
            <main className="flex-1">
                <div className="container mx-auto px-4 py-12 md:py-20">
                    <div className="text-center space-y-4">
                        <h1 className="text-4xl font-bold tracking-tight">Simple, Transparent Pricing</h1>
                        <p className="mt-2 text-lg text-muted-foreground max-w-2xl mx-auto">
                            Choose the best plan for your business or your society. No hidden fees, ever.
                        </p>
                    </div>

                    <Tabs defaultValue="vendor" className="max-w-4xl mx-auto mt-12">
                        <TabsList className="grid w-full grid-cols-2">
                            <TabsTrigger value="vendor">For Vendors & Services</TabsTrigger>
                            <TabsTrigger value="society">For Society Management</TabsTrigger>
                        </TabsList>
                        <TabsContent value="vendor" className="mt-8">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <Card className="flex flex-col">
                                    <CardHeader>
                                        <CardTitle>Basic Plan</CardTitle>
                                        <CardDescription>Get started and list your service for free.</CardDescription>
                                    </CardHeader>
                                    <CardContent className="flex-1 space-y-4">
                                        <div className="text-4xl font-bold">Free</div>
                                        <ul className="space-y-2">
                                        {vendorFreePlanFeatures.map((feature, index) => (
                                                <li key={index} className="flex items-center gap-2">
                                                    <Check className="h-5 w-5 text-green-500" />
                                                    <span className="text-muted-foreground">{feature}</span>
                                                </li>
                                        ))}
                                        </ul>
                                    </CardContent>
                                    <CardFooter>
                                        <Button asChild className="w-full">
                                            <Link href="/sign-up">Get Started</Link>
                                        </Button>
                                    </CardFooter>
                                </Card>
                                <Card className="border-primary flex flex-col shadow-lg">
                                    <CardHeader>
                                        <CardTitle>Premium Vendor</CardTitle>
                                        <CardDescription>Unlock powerful features to boost your visibility and sales.</CardDescription>
                                    </CardHeader>
                                    <CardContent className="flex-1 space-y-4">
                                        <div className="text-4xl font-bold">
                                            ₹499 <span className="text-lg font-normal text-muted-foreground">/ month</span>
                                        </div>
                                        <ul className="space-y-2">
                                        {vendorPremiumPlanFeatures.map((feature, index) => (
                                                <li key={index} className="flex items-center gap-2">
                                                    <Check className="h-5 w-5 text-primary" />
                                                    <span>{feature}</span>
                                                </li>
                                        ))}
                                        </ul>
                                    </CardContent>
                                    <CardFooter>
                                        <Button className="w-full">
                                            Choose Premium
                                        </Button>
                                    </CardFooter>
                                </Card>
                            </div>
                        </TabsContent>
                        <TabsContent value="society" className="mt-8">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <Card className="flex flex-col">
                                    <CardHeader>
                                        <CardTitle>Basic Society</CardTitle>
                                        <CardDescription>Essential features for a connected community, for free.</CardDescription>
                                    </CardHeader>
                                    <CardContent className="flex-1 space-y-4">
                                        <div className="text-4xl font-bold">Free</div>
                                        <ul className="space-y-2">
                                        {societyBasicFeatures.map((feature, index) => (
                                                <li key={index} className="flex items-center gap-2">
                                                    <Check className="h-5 w-5 text-green-500" />
                                                    <span className="text-muted-foreground">{feature}</span>
                                                </li>
                                        ))}
                                        </ul>
                                    </CardContent>
                                    <CardFooter>
                                         <Button asChild className="w-full">
                                            <Link href="/sign-up">Get Started</Link>
                                        </Button>
                                    </CardFooter>
                                </Card>
                                <Card className="border-primary flex flex-col shadow-lg">
                                    <CardHeader>
                                        <CardTitle>Premium Society</CardTitle>
                                        <CardDescription>A complete management suite for a modern, secure, and efficient society.</CardDescription>
                                    </CardHeader>
                                    <CardContent className="flex-1 space-y-4">
                                        <div className="text-4xl font-bold">Contact Us</div>
                                        <ul className="space-y-2">
                                        {societyPremiumFeatures.map((feature, index) => (
                                                <li key={index} className="flex items-center gap-2">
                                                    <Check className="h-5 w-5 text-primary" />
                                                    <span>{feature}</span>
                                                </li>
                                        ))}
                                        </ul>
                                    </CardContent>
                                    <CardFooter>
                                        <Button className="w-full">
                                            Get a Quote
                                        </Button>
                                    </CardFooter>
                                </Card>
                            </div>
                        </TabsContent>
                    </Tabs>
                </div>
            </main>
        </div>
    );
}
