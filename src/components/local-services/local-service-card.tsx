import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import type { LocalService } from '@/lib/types';
import { Phone, User } from 'lucide-react';

type LocalServiceCardProps = {
    service: LocalService;
};

export function LocalServiceCard({ service }: LocalServiceCardProps) {
    return (
        <Card className="flex flex-col">
            <CardHeader>
                <div className="flex items-center gap-3">
                    <div className="p-3 bg-muted rounded-lg">
                        <service.icon className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                        <CardTitle className="text-lg">{service.name}</CardTitle>
                        <CardDescription>{service.providerName}</CardDescription>
                    </div>
                </div>
            </CardHeader>
            <CardContent className="flex-1 space-y-4">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Phone className="h-4 w-4" />
                    <span>{service.phone}</span>
                </div>
                 <p className="text-sm text-card-foreground/90">{service.description}</p>
            </CardContent>
            <div className="p-4 pt-0">
                <Button className="w-full">Call Now</Button>
            </div>
        </Card>
    );
}
