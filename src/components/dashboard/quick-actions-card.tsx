'use client'; // <-- This is the fix for the error
import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Wrench, Megaphone, ShoppingCart, MessageSquarePlus } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export function QuickActionsCard() {
    const { toast } = useToast();

    const handleComingSoon = () => {
        toast({
            title: "Feature Coming Soon!",
            description: "We're working hard to bring this feature to you.",
        });
    };

    const actions = [
        { label: 'New Complaint', icon: Wrench, href: '/complaints', onClick: () => {} },
        { label: 'Pay Bills', icon: MessageSquarePlus, href: '#', onClick: handleComingSoon },
        { label: 'Browse Market', icon: ShoppingCart, href: '/marketplace', onClick: () => {} },
        { label: 'Post Notice', icon: Megaphone, href: '/notices/new', onClick: () => {} },
    ];

    return (
        <Card>
            <CardContent className="p-4 grid grid-cols-2 md:grid-cols-4 gap-4">
                {actions.map(action => (
                    <Button key={action.label} variant="outline" className="flex flex-col h-24 gap-2" asChild={!!action.href && action.href !== '#'} onClick={action.onClick}>
                        {action.href && action.href !== '#' ? (
                            <Link href={action.href}>
                                <action.icon className="h-6 w-6 text-primary" />
                                <span className="text-xs text-center">{action.label}</span>
                            </Link>
                        ) : (
                             <div>
                                <action.icon className="h-6 w-6 text-primary" />
                                <span className="text-xs text-center">{action.label}</span>
                            </div>
                        )}
                    </Button>
                ))}
            </CardContent>
        </Card>
    );
}
