import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Separator } from '@/components/ui/separator';
import { Checkbox } from '@/components/ui/checkbox';
import { BadgeCheck } from 'lucide-react';

const categories = ['Groceries', 'Milk', 'Vegetables', 'Plumber', 'Electrician', 'Cleaning'];

export default function VendorRegistrationPage() {
    return (
        <div className="max-w-2xl mx-auto">
            <Card>
                <CardHeader>
                    <CardTitle className="text-2xl">Become a Vendor</CardTitle>
                    <CardDescription>
                        List your service on Neighbit and reach more customers in your community.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <form className="grid gap-6">
                        <div className="grid gap-2">
                            <Label htmlFor="business-name">Business Name</Label>
                            <Input id="business-name" placeholder="e.g. Fresh Farms Daily" required />
                        </div>

                        <div className="grid gap-2">
                            <Label htmlFor="category">Service Category</Label>
                             <Select>
                                <SelectTrigger id="category">
                                    <SelectValue placeholder="Select a category" />
                                </SelectTrigger>
                                <SelectContent>
                                    {categories.map(category => (
                                        <SelectItem key={category} value={category}>{category}</SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>
                        
                        <div className="grid gap-2">
                            <Label htmlFor="phone">Contact Phone</Label>
                            <div className="flex items-center gap-2">
                                <div className="flex h-10 w-16 items-center justify-center rounded-md border border-input bg-background px-3 py-2 text-sm text-muted-foreground">
                                    +91
                                </div>
                                <Input id="phone" type="tel" placeholder="98765 43210" required className="flex-1" />
                            </div>
                        </div>
                        
                        <div className="grid gap-2">
                            <Label htmlFor="description">Service Description</Label>
                            <Textarea id="description" placeholder="Briefly describe the services you offer..." />
                        </div>

                        <Separator />

                        <div className="grid gap-4">
                            <div className="flex items-center gap-2">
                                <BadgeCheck className="h-6 w-6 text-primary" />
                                <h3 className="text-lg font-semibold">Get Verified</h3>
                            </div>
                            <p className="text-sm text-muted-foreground">
                                Upload a government-issued ID (like Aadhar or PAN card) to get a "Verified" badge on your profile. This builds trust with residents and can increase your bookings. We only use this for verification and do not store your documents.
                            </p>
                            <div className="grid gap-2">
                                <Label htmlFor="id-document">Upload ID Document</Label>
                                <Input id="id-document" type="file" required />
                            </div>
                            <div className="flex items-center space-x-2">
                                <Checkbox id="consent" required />
                                <label
                                htmlFor="consent"
                                className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                                >
                                I consent to the verification process.
                                </label>
                            </div>
                        </div>
                        
                        <Button type="submit" className="w-full">Submit for Review</Button>
                    </form>
                </CardContent>
            </Card>
        </div>
    );
}
