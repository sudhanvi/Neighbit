'use client';
import {
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from '@/components/ui/table';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { MoreHorizontal } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import type { Complaint } from '@/lib/types';

const statusVariant: Record<Complaint['status'], 'default' | 'secondary' | 'destructive' | 'outline'> = {
    'Pending': 'destructive',
    'In Progress': 'secondary',
    'Resolved': 'default',
    'Closed': 'outline'
}

type ComplaintsTableProps = {
  complaints: Complaint[];
};

export function ComplaintsTable({ complaints }: ComplaintsTableProps) {
  return (
    <Card>
        <CardHeader>
            <CardTitle>Complaint History</CardTitle>
            <CardDescription>A log of all complaints submitted in the society.</CardDescription>
        </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Flat</TableHead>
              <TableHead className="hidden md:table-cell">Resident</TableHead>
              <TableHead>Complaint</TableHead>
              <TableHead>Category</TableHead>
              <TableHead className="hidden md:table-cell">Date</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>
                <span className="sr-only">Actions</span>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {complaints.map((complaint) => (
              <TableRow key={complaint.id}>
                <TableCell className="font-medium">{complaint.flatNumber}</TableCell>
                 <TableCell className="hidden md:table-cell">{complaint.residentName}</TableCell>
                <TableCell>{complaint.title}</TableCell>
                <TableCell>
                    <Badge variant="outline">{complaint.category}</Badge>
                </TableCell>
                <TableCell className="hidden md:table-cell">{new Date(complaint.date).toLocaleDateString()}</TableCell>
                <TableCell>
                    <Badge variant={statusVariant[complaint.status]}>{complaint.status}</Badge>
                </TableCell>
                <TableCell>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button aria-haspopup="true" size="icon" variant="ghost">
                        <MoreHorizontal className="h-4 w-4" />
                        <span className="sr-only">Toggle menu</span>
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuLabel>Actions</DropdownMenuLabel>
                      <DropdownMenuItem>View Details</DropdownMenuItem>
                      <DropdownMenuItem>Update Status</DropdownMenuItem>
                      <DropdownMenuItem>Assign to Vendor</DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
