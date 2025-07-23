import { NextResponse } from 'next/server';
import { verifyAuthAndGetProfile } from '@/lib/auth-utils';
import type { Bill } from '@/lib/types';

// GET: Fetch all bills for the logged-in resident
export async function GET(request: Request) {
    try {
        const profile = await verifyAuthAndGetProfile();
        
        // This is placeholder data. In a real app, you would query a 'bills' collection
        // in Firestore where userId matches profile.id.
        const bills: Bill[] = [
            { id: 'bill1', userId: profile.id, title: 'Maintenance - July 2025', amount: 2500, dueDate: '2025-08-05', status: 'Due' },
            { id: 'bill2', userId: profile.id, title: 'Clubhouse Booking', amount: 2000, dueDate: '2025-07-28', status: 'Due' },
            { id: 'bill3', userId: profile.id, title: 'Maintenance - June 2025', amount: 2500, dueDate: '2025-07-05', status: 'Paid' },
        ];

        return NextResponse.json(bills, { status: 200 });
    } catch (error: any) {
        return NextResponse.json({ error: error.message || 'Internal Server Error' }, { status: 500 });
    }
}
