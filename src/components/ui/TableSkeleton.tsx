'use client';
import { Skeleton } from '@/components/ui/skeleton';
import { Table, TableBody, TableCell, TableHeader, TableRow } from '@/components/ui/table';

interface TableSkeletonProps {
    rows?: number;
    cells?: number;
}

export function TableSkeleton({ rows = 5, cells = 3 }: TableSkeletonProps) {
    return (
        <Table>
            <TableHeader>
                <TableRow>
                    {[...Array(cells)].map((_, i) => (
                        <TableCell key={i}><Skeleton className="h-5 w-full" /></TableCell>
                    ))}
                </TableRow>
            </TableHeader>
            <TableBody>
                {[...Array(rows)].map((_, i) => (
                    <TableRow key={i}>
                        {[...Array(cells)].map((_, j) => (
                            <TableCell key={j}><Skeleton className="h-8 w-full" /></TableCell>
                        ))}
                    </TableRow>
                ))}
            </TableBody>
        </Table>
    );
}
