import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { HomesHeader } from "@/components/homes/HomesHeader";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

export default function ListPropertyPage() {
    return (
        <div>
            <HomesHeader />
            <main className="container mx-auto p-4 md:p-6 max-w-3xl">
                <Card>
                    <CardHeader>
                        <CardTitle>List Your Property</CardTitle>
                        <CardDescription>Fill in the details below to list your property for rent or sale.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="grid gap-2">
                            <Label htmlFor="title">Property Title</Label>
                            <Input id="title" placeholder="e.g., Spacious 2BHK in Serene Gardens" />
                        </div>
                         <div className="grid gap-2">
                            <Label htmlFor="address">Address</Label>
                            <Input id="address" placeholder="e.g., A-502, Serene Gardens, Hyderabad" />
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="description">Description</Label>
                            <Textarea id="description" placeholder="Describe the property, amenities, etc." />
                        </div>
                         <div className="grid gap-2">
                            <Label htmlFor="images">Upload Photos</Label>
                            <Input id="images" type="file" multiple />
                        </div>
                    </CardContent>
                    <CardFooter>
                        <Button>Submit Listing for Review</Button>
                    </CardFooter>
                </Card>
            </main>
        </div>
    );
}
