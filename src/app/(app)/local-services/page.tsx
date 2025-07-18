import { localServices } from '@/lib/data';
import { LocalServiceCard } from '@/components/local-services/local-service-card';
import { Button } from '@/components/ui/button';
import { PlusCircle } from 'lucide-react';

export default function LocalServicesPage() {
    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold">Local Services</h1>
                    <p className="text-muted-foreground">Trusted service providers in your neighbourhood.</p>
                </div>
                <Button variant="outline">
                    <PlusCircle className="mr-2 h-4 w-4" />
                    Recommend a Service
                </Button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {localServices.map((service) => (
                    <LocalServiceCard key={service.id} service={service} />
                ))}
            </div>
        </div>
    );
}
