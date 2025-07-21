'use client';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';

// Dummy data for visitors currently inside
const currentVisitors = [
  { id: 1, name: 'Ravi Kumar', flat: 'A-301', vehicle: 'TS09AB1234', status: 'Inside' },
  { id: 2, name: 'Anjali Sharma', flat: 'B-102', vehicle: 'N/A', status: 'Inside' },
  { id: 3, name: 'Delivery Agent', flat: 'C-405', vehicle: 'AP07CD5678', status: 'Inside' },
];

export default function SecurityDashboardPage() {
    return (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-1">
                <Card>
                    <CardHeader>
                        <CardTitle>Visitor Check-in</CardTitle>
                        <CardDescription>Enter details for a new visitor.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="grid gap-2">
                            <Label htmlFor="visitor-name">Visitor Name</Label>
                            <Input id="visitor-name" placeholder="e.g., Anjali Sharma" />
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="flat-number">Visiting Flat No.</Label>
                            <Input id="flat-number" placeholder="e.g., B-102" />
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="vehicle-number">Vehicle Number (Optional)</Label>
                            <Input id="vehicle-number" placeholder="e.g., TS09AB1234" />
                        </div>
                    </CardContent>
                    <CardFooter>
                        <Button className="w-full">Notify Resident & Check-in</Button>
                    </CardFooter>
                </Card>
            </div>
            <div className="lg:col-span-2">
                <Card>
                    <CardHeader>
                        <CardTitle>Live Visitor Log</CardTitle>
                        <CardDescription>Visitors currently inside the society.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Visitor Name</TableHead>
                                    <TableHead>Flat No.</TableHead>
                                    <TableHead>Vehicle No.</TableHead>
                                    <TableHead>Action</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {currentVisitors.map((visitor) => (
                                    <TableRow key={visitor.id}>
                                        <TableCell className="font-medium">{visitor.name}</TableCell>
                                        <TableCell>{visitor.flat}</TableCell>
                                        <TableCell>
                                            <Badge variant="secondary">{visitor.vehicle}</Badge>
                                        </TableCell>
                                        <TableCell>
                                            <Button variant="outline" size="sm">Check-out</Button>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
