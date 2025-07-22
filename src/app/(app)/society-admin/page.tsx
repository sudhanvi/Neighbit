'use client';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

// In a real app, this would be fetched from the database
const hasAdmin = false; 
const currentAdmin = { name: 'Mr. Sharma', role: 'President', flat: 'A-101' };

export default function SocietyAdminPage() {
    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold">Society Administration</h1>
                <p className="text-muted-foreground">View current committee members or participate in elections.</p>
            </div>
            
            {hasAdmin ? (
                <Card>
                    <CardHeader>
                        <CardTitle>Current Committee</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p>{currentAdmin.name} ({currentAdmin.role}) - {currentAdmin.flat}</p>
                        {/* List other members here */}
                    </CardContent>
                </Card>
            ) : (
                <Card className="border-primary">
                    <CardHeader>
                        <CardTitle>No Active Committee Found</CardTitle>
                        <CardDescription>
                            Your society does not have an active administration committee set up in Neighbit.
                            An election is required to select a President, Treasurer, and other members.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Button asChild>
                            <Link href="/society-admin/election">
                                View Election Status & Vote
                            </Link>
                        </Button>
                    </CardContent>
                </Card>
            )}
        </div>
    );
}
