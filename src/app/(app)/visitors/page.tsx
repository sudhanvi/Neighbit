'use client';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Search } from 'lucide-react';

const visitorHistory = [
  { id: 1, name: 'Ravi Kumar', flat: 'A-301', vehicle: 'TS09AB1234', date: '2024-07-20', status: 'Checked Out' },
  { id: 2, name: 'Anjali Sharma', flat: 'B-102', vehicle: 'N/A', date: '2024-07-20', status: 'Inside' },
  { id: 3, name: 'Zomato Delivery', flat: 'C-405', vehicle: 'AP07CD5678', date: '2024-07-21', status: 'Inside' },
  { id: 4, name: 'Priya Singh', flat: 'A-101', vehicle: 'N/A', date: '2024-07-21', status: 'Checked Out' },
];

export default function VisitorLogPage() {
    return (
        <div className="space-y-6">
             <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold">Visitor History</h1>
                    <p className="text-muted-foreground">A complete log of all visitors to the society.</p>
                </div>
            </div>
            <Card>
                <CardHeader>
                    <div className="relative w-full max-w-sm">
                        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                        <Input placeholder="Search by visitor name or flat number..." className="pl-8" />
                    </div>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Visitor Name</TableHead>
                                <TableHead>Flat No.</TableHead>
                                <TableHead>Vehicle No.</TableHead>
                                <TableHead>Date</TableHead>
                                <TableHead>Status</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {visitorHistory.map((visitor) => (
                                <TableRow key={visitor.id}>
                                    <TableCell className="font-medium">{visitor.name}</TableCell>
                                    <TableCell>{visitor.flat}</TableCell>
                                    <TableCell>{visitor.vehicle}</TableCell>
                                    <TableCell>{visitor.date}</TableCell>
                                    <TableCell>
                                        <Badge variant={visitor.status === 'Inside' ? 'default' : 'outline'}>
                                            {visitor.status}
                                        </Badge>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    );
}
