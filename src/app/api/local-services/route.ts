import { NextResponse } from 'next/server';
import { Wrench, Zap, Sun, Droplets } from 'lucide-react'; // Note: Cannot return components from API

// In a real app, this data would be fetched from Firestore.
// For the API, we return identifiers that the frontend can map to icons.
const localServices = [
    { id: 'ls1', name: 'Plumber', providerName: 'Raju Plumbing', phone: '9876543210', description: 'All kinds of plumbing work.', icon: 'Wrench' },
    { id: 'ls2', name: 'Electrician', providerName: 'Suresh Electricals', phone: '9876543211', description: 'Wiring and fixture repairs.', icon: 'Zap' },
    { id: 'ls3', name: 'Solar Maintenance', providerName: 'Surya Solar', phone: '9876543212', description: 'Panel cleaning and checks.', icon: 'Sun' },
    { id: 'ls4', name: 'Water Tank Cleaning', providerName: 'Clean Tanks Co.', phone: '9876543213', description: 'Professional tank cleaning.', icon: 'Droplets' },
];

export async function GET(request: Request) {
    try {
        return NextResponse.json(localServices, { status: 200 });
    } catch (error) {
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
