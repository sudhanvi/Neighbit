import { NextResponse } from 'next/server';

// This is a placeholder. In a real app, this would fetch from Firestore.
const facilities = [
    { id: 'clubhouse', name: 'Society Clubhouse', description: 'Available for parties and events.', image: 'https://placehold.co/400x300.png?text=Clubhouse', bookingCost: 2500 },
    { id: 'tennis-court', name: 'Tennis Court', description: 'Book hourly slots for a game.', image: 'https://placehold.co/400x300.png?text=Tennis+Court', bookingCost: 200 },
    { id: 'swimming-pool', name: 'Swimming Pool', description: 'Morning and evening slots available.', image: 'https://placehold.co/400x300.png?text=Pool', bookingCost: 100 },
];

export async function GET(request: Request) {
    try {
        // In a real implementation, you would query your Firestore 'facilities' collection here.
        return NextResponse.json(facilities, { status: 200 });
    } catch (error) {
        console.error('Error fetching facilities:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
