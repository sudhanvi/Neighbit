import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Wrench, Megaphone, ShoppingCart, MessageSquarePlus } from 'lucide-react';

const actions = [
    { label: 'New Complaint', icon: Wrench, href: '/complaints' },
    { label: 'Pay Bills', icon: MessageSquarePlus, href: '#' },
    { label: 'Browse Market', icon: ShoppingCart, href: '/marketplace' },
    { label: 'Post Notice', icon: Megaphone, href: '/notices/new' },
]

export function QuickActionsCard() {
    return (
        <Card>
            <CardContent className="p-4 grid grid-cols-2 md:grid-cols-4 gap-4">
                {actions.map(action => (
                    <Button key={action.label} variant="outline" className="flex flex-col h-24 gap-2" asChild>
                        <Link href={action.href}>
                            <action.icon className="h-6 w-6 text-primary" />
                            <span className="text-xs text-center">{action.label}</span>
                        </Link>
                    </Button>
                ))}
            </CardContent>
        </Card>
    );
}
